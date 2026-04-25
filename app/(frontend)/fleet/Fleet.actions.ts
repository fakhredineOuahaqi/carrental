'use server'

// ===== Enums =====
/** 车辆状态：可用(AVAILABLE) | 不可用(UNAVAILABLE) | 维护中(MAINTENANCE) */
export type CarStatus = 'AVAILABLE' | 'UNAVAILABLE' | 'MAINTENANCE'

/** 变速箱类型：手动(MANUAL) | 自动(AUTOMATIC) */
export type TransmissionType = 'MANUAL' | 'AUTOMATIC'

/** 燃油类型：汽油(PETROL) | 柴油(DIESEL) | 混合动力(HYBRID) | 电动(ELECTRIC) */
export type FuelType = 'PETROL' | 'DIESEL' | 'HYBRID' | 'ELECTRIC'

/** 预订状态：待处理(PENDING) | 已确认(CONFIRMED) | 活跃(ACTIVE) | 已完成(COMPLETED) | 已取消(CANCELLED) */
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'

/** 地点状态：激活(ACTIVE) | 停用(INACTIVE) */
export type LocationStatus = 'ACTIVE' | 'INACTIVE'

// ===== Data Structures =====
export interface LocationOption {
  location_id: string         // data-from: location-id
  location_name: string       // data-from: location-name
}

export interface CategoryOption {
  category_id: string         // data-from: carcategory-id
  category_name: string       // data-from: carcategory-name
}

export interface FleetFilterOptions {
  locations: LocationOption[]
  categories: CategoryOption[]
  seatsOptions: number[]        // aggregated
  priceRange: {
    min: number                 // aggregated
    max: number                 // aggregated
  }
}

export interface FleetCarItem {
  car_id: string                     // data-from: car-id
  car_slug: string                   // data-from: car-slug
  car_primaryImageUrl: string        // data-from: car-primaryImageUrl
  car_modelName: string              // data-from: car-modelName
  car_year: number | null            // data-from: car-year
  car_color: string | null           // data-from: car-color
  car_transmission: TransmissionType // data-from: car-transmission
  car_fuelType: FuelType             // data-from: car-fuelType
  car_seats: number                  // data-from: car-seats
  car_luggage: number                // data-from: car-luggage
  car_dailyRate: number              // data-from: car-dailyRate
  category_name: string              // data-from: carcategory-name
}

// ===== Input / Output =====
export interface GetFleetPageFiltersOutput {
  filters: FleetFilterOptions
}

export interface GetFleetCarsInput {
  categoryId?: string
  pickupDate?: string
  returnDate?: string
  transmission?: TransmissionType
  fuelType?: FuelType
  seats?: number
  minPrice?: number
  maxPrice?: number
  page: number
  page_size: number
}

export interface GetFleetCarsOutput {
  list: FleetCarItem[]
  total: number
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  withResult
} from '@/frontend/action_utils'

// ===== Actions =====

/**
 * 获取筛选栏的所有选项数据，包括地点、车辆分类、座位数配置和价格区间
 */
export const getFleetPageFilters = withResult(async (): Promise<GetFleetPageFiltersOutput> => {
  const [locations, categories, priceAgg] = await prisma.$transaction([
    prisma.location.findMany({
      where: { status: 'ACTIVE' },
      select: { id: true, name: true },
      orderBy: { displayOrder: 'asc' }
    }),
    prisma.carcategory.findMany({
      select: { id: true, name: true },
      orderBy: { displayOrder: 'asc' }
    }),
    prisma.car.aggregate({
      where: { status: 'AVAILABLE' },
      _min: { dailyRate: true },
      _max: { dailyRate: true }
    })
  ])

  const seatsGroups = await prisma.car.groupBy({
    by: ['seats'],
    where: { status: 'AVAILABLE' },
    orderBy: { seats: 'asc' }
  })

  return {
    filters: {
      locations: locations.map(l => ({
        location_id: l.id,
        location_name: l.name
      })),
      categories: categories.map(c => ({
        category_id: c.id,
        category_name: c.name
      })),
      seatsOptions: seatsGroups.map(s => s.seats),
      priceRange: {
        min: priceAgg._min.dailyRate ? priceAgg._min.dailyRate.toNumber() : 0,
        max: priceAgg._max.dailyRate ? priceAgg._max.dailyRate.toNumber() : 1000
      }
    }
  }
})

/**
 * 获取车队列表，支持分页与复合筛选，同时剔除在选定日期内已被占用的车辆
 */
export const getFleetCars = withResult(async (input: GetFleetCarsInput): Promise<GetFleetCarsOutput> => {
  const {
    categoryId,
    pickupDate,
    returnDate,
    transmission,
    fuelType,
    seats,
    minPrice,
    maxPrice,
    page = 1,
    page_size = 9
  } = input

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: any = {
    status: 'AVAILABLE' // 约束域：车队列表仅展示 AVAILABLE 的车辆
  }

  if (categoryId) {
    where.categoryId = categoryId
  }

  if (transmission) {
    where.transmission = transmission.toUpperCase()
  }

  if (fuelType) {
    where.fuelType = fuelType.toUpperCase()
  }

  if (seats) {
    where.seats = seats
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    where.dailyRate = {}
    if (minPrice !== undefined) where.dailyRate.gte = minPrice
    if (maxPrice !== undefined) where.dailyRate.lte = maxPrice
  }

  if (pickupDate && returnDate) {
    const pDate = new Date(pickupDate)
    const rDate = new Date(returnDate)
    if (!isNaN(pDate.getTime()) && !isNaN(rDate.getTime())) {
      // 通过 NOT (none) 级联判定可用性：如果在预订区间存在重叠的有效订单，则排除此车
      where.bookings = {
        none: {
          status: { in: ['PENDING', 'CONFIRMED', 'ACTIVE'] },
          pickupDate: { lt: rDate },
          returnDate: { gt: pDate }
        }
      }
    }
  }

  const skip = (page - 1) * page_size
  const take = page_size

  const [total, cars] = await prisma.$transaction([
    prisma.car.count({ where }),
    prisma.car.findMany({
      where,
      skip,
      take,
      orderBy: { sortOrder: 'asc' },
      select: {
        id: true,
        slug: true,
        primaryImageUrl: true,
        modelName: true,
        year: true,
        color: true,
        transmission: true,
        fuelType: true,
        seats: true,
        luggage: true,
        dailyRate: true,
        category: {
          select: { name: true }
        }
      }
    })
  ])

  return {
    total,
    list: cars.map(car => ({
      car_id: car.id,
      car_slug: car.slug,
      car_primaryImageUrl: car.primaryImageUrl,
      car_modelName: car.modelName,
      car_year: car.year,
      car_color: car.color,
      car_transmission: car.transmission as TransmissionType,
      car_fuelType: car.fuelType as FuelType,
      car_seats: car.seats,
      car_luggage: car.luggage,
      car_dailyRate: car.dailyRate.toNumber(),
      category_name: car.category.name
    }))
  }
})
