'use server'

// ===== Enums =====
/** 车辆状态：可用(AVAILABLE) | 不可用(UNAVAILABLE) | 维护中(MAINTENANCE) */
export type CarStatus = 'AVAILABLE' | 'UNAVAILABLE' | 'MAINTENANCE'

/** 变速箱类型：手动(MANUAL) | 自动(AUTOMATIC) */
export type TransmissionType = 'MANUAL' | 'AUTOMATIC'

/** 燃油类型：汽油(PETROL) | 柴油(DIESEL) | 混动(HYBRID) | 电动(ELECTRIC) */
export type FuelType = 'PETROL' | 'DIESEL' | 'HYBRID' | 'ELECTRIC'

/** 计费费率类型：日(DAILY) | 周(WEEKLY) | 月(MONTHLY) */
export type RateType = 'DAILY' | 'WEEKLY' | 'MONTHLY'

// ===== Data Structures =====

export interface AmenitiesJson {
  items?: string[]
}

export interface GalleryImage {
  image_id: string        // data-from: carimage-id
  image_url: string       // data-from: carimage-imageUrl
  alt_text: string | null // data-from: carimage-altText
}

export interface RelatedCarItem {
  car_id: string                  // data-from: car-id
  car_slug: string                // data-from: car-slug
  model_name: string              // data-from: car-modelName
  primary_image_url: string       // data-from: car-primaryImageUrl
  category_name: string           // data-from: carcategory-name
  seats: number                   // data-from: car-seats
  transmission: TransmissionType  // data-from: car-transmission
  fuel_type: FuelType             // data-from: car-fuelType
  daily_rate: number              // data-from: car-dailyRate
}

export interface CarDetailItem {
  car_id: string                              // data-from: car-id
  category_id: string                         // data-from: carcategory-id
  category_name: string                       // data-from: carcategory-name
  model_name: string                          // data-from: car-modelName
  slug: string                                // data-from: car-slug
  short_description: string | null            // data-from: car-shortDescription
  description: string | null                  // data-from: car-description
  primary_image_url: string                   // data-from: car-primaryImageUrl
  year: number | null                         // data-from: car-year
  color: string | null                        // data-from: car-color
  engine: string | null                       // data-from: car-engine
  transmission: TransmissionType              // data-from: car-transmission
  fuel_type: FuelType                         // data-from: car-fuelType
  seats: number                               // data-from: car-seats
  doors: number                               // data-from: car-doors
  luggage: number                             // data-from: car-luggage
  daily_rate: number                          // data-from: car-dailyRate
  weekly_rate: number | null                  // data-from: car-weeklyRate
  monthly_rate: number | null                 // data-from: car-monthlyRate
  deposit_amount: number                      // data-from: car-depositAmount
  minimum_age: number                         // data-from: car-minimumAge
  mileage_policy_text: string | null          // data-from: car-mileagePolicyText
  fuel_policy_text: string | null             // data-from: car-fuelPolicyText
  insurance_note: string | null               // data-from: car-insuranceNote
  driver_license_requirement: string | null   // data-from: car-driverLicenseRequirement
  amenities: AmenitiesJson | null             // data-from: car-amenitiesJson
  status: CarStatus                           // data-from: car-status
  gallery: GalleryImage[]                     // aggregated
}

export interface LocationOption {
  location_id: string          // data-from: location-id
  name: string                 // data-from: location-name
  city_name: string            // data-from: location-cityName
  is_airport: boolean          // data-from: location-isAirport
  airport_code: string | null  // data-from: location-airportCode
}

// ===== Input / Output =====

export interface GetFleetDetailInput {
  car_slug: string
}

export interface GetFleetDetailOutput {
  car: CarDetailItem
  related_cars: RelatedCarItem[]
}

export interface GetActiveLocationsOutput {
  locations: LocationOption[]
}

export interface CalculateBookingPriceInput {
  car_id: string
  pickup_date: string // ISO string
  return_date: string // ISO string
}

export interface CalculateBookingPriceOutput {
  total_days: number
  rate_type: RateType
  rate_amount: number
  total_price: number
  deposit_amount: number
}

export interface SubmitBookingInput {
  car_id: string
  pickup_location_id: string
  dropoff_location_id: string
  pickup_date: string // ISO string
  return_date: string // ISO string
}

export interface SubmitBookingOutput {
  booking_id: string
  booking_code: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext, withResult, UserRole
} from '@/frontend/action_utils'

// ===== Helpers =====

/**
 * 内部租金计算逻辑
 */
function calculateRentalPrice(
  pickupDateStr: string,
  returnDateStr: string,
  dailyRate: number,
  weeklyRate: number | null,
  monthlyRate: number | null
) {
  const pickup = new Date(pickupDateStr)
  const returnD = new Date(returnDateStr)

  if (isNaN(pickup.getTime()) || isNaN(returnD.getTime())) {
    throw new Error('Invalid dates provided.')
  }

  if (returnD.getTime() <= pickup.getTime()) {
    throw new Error('Return date must be strictly after pickup date.')
  }

  const msDiff = returnD.getTime() - pickup.getTime()
  let totalDays = Math.ceil(msDiff / (1000 * 60 * 60 * 24))
  if (totalDays < 1) totalDays = 1

  let rateType: RateType = 'DAILY'
  let rateAmount = dailyRate
  let totalPrice = 0

  if (totalDays >= 30 && monthlyRate !== null) {
    rateType = 'MONTHLY'
    rateAmount = monthlyRate
    const months = Math.floor(totalDays / 30)
    const remainderDays = totalDays % 30
    totalPrice = (monthlyRate * months) + (dailyRate * remainderDays)
  } else if (totalDays >= 7 && weeklyRate !== null) {
    rateType = 'WEEKLY'
    rateAmount = weeklyRate
    const weeks = Math.floor(totalDays / 7)
    const remainderDays = totalDays % 7
    totalPrice = (weeklyRate * weeks) + (dailyRate * remainderDays)
  } else {
    rateType = 'DAILY'
    rateAmount = dailyRate
    totalPrice = dailyRate * totalDays
  }

  return { totalDays, rateType, rateAmount, totalPrice }
}

/**
 * 生成唯一的预订编号 BK + YYYYMMDD + 4位大写随机字母数字
 */
async function generateUniqueBookingCode(): Promise<string> {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let isUnique = false
  let code = ''
  
  while (!isUnique) {
    const today = new Date()
    const yyyy = today.getFullYear()
    const mm = String(today.getMonth() + 1).padStart(2, '0')
    const dd = String(today.getDate()).padStart(2, '0')
    
    let randomPart = ''
    for (let i = 0; i < 4; i++) {
      randomPart += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    
    code = `BK${yyyy}${mm}${dd}${randomPart}`

    const existing = await prisma.booking.findUnique({
      where: { bookingCode: code }
    })
    
    if (!existing) {
      isUnique = true
    }
  }
  return code
}


// ===== Actions =====

/**
 * 获取车辆详情及关联推荐车辆
 */
export const getFleetDetail = withResult(async (input: GetFleetDetailInput): Promise<GetFleetDetailOutput> => {
  const car = await prisma.car.findUnique({
    where: { slug: input.car_slug },
    include: {
      category: true,
      gallery: {
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }]
      }
    }
  })

  if (!car) {
    throw new Error('Vehicle not found.')
  }

  // 查出同分类下其他 AVAILABLE 的车辆作为推荐
  const relatedCars = await prisma.car.findMany({
    where: {
      categoryId: car.categoryId,
      status: 'AVAILABLE',
      id: { not: car.id }
    },
    orderBy: { sortOrder: 'asc' },
    take: 4,
    include: {
      category: true
    }
  })

  return {
    car: {
      car_id: car.id,
      category_id: car.categoryId,
      category_name: car.category.name,
      model_name: car.modelName,
      slug: car.slug,
      short_description: car.shortDescription,
      description: car.description,
      primary_image_url: car.primaryImageUrl,
      year: car.year,
      color: car.color,
      engine: car.engine,
      transmission: car.transmission as TransmissionType,
      fuel_type: car.fuelType as FuelType,
      seats: car.seats,
      doors: car.doors,
      luggage: car.luggage,
      daily_rate: car.dailyRate.toNumber(),
      weekly_rate: car.weeklyRate?.toNumber() ?? null,
      monthly_rate: car.monthlyRate?.toNumber() ?? null,
      deposit_amount: car.depositAmount.toNumber(),
      minimum_age: car.minimumAge,
      mileage_policy_text: car.mileagePolicyText,
      fuel_policy_text: car.fuelPolicyText,
      insurance_note: car.insuranceNote,
      driver_license_requirement: car.driverLicenseRequirement,
      amenities: car.amenitiesJson as unknown as AmenitiesJson | null,
      status: car.status as CarStatus,
      gallery: car.gallery.map(img => ({
        image_id: img.id,
        image_url: img.imageUrl,
        alt_text: img.altText
      }))
    },
    related_cars: relatedCars.map(rc => ({
      car_id: rc.id,
      car_slug: rc.slug,
      model_name: rc.modelName,
      primary_image_url: rc.primaryImageUrl,
      category_name: rc.category.name,
      seats: rc.seats,
      transmission: rc.transmission as TransmissionType,
      fuel_type: rc.fuelType as FuelType,
      daily_rate: rc.dailyRate.toNumber()
    }))
  }
})

/**
 * 获取激活状态的网点选项
 */
export const getActiveLocations = withResult(async (): Promise<GetActiveLocationsOutput> => {
  const locations = await prisma.location.findMany({
    where: { status: 'ACTIVE' },
    orderBy: [{ displayOrder: 'asc' }, { createdAt: 'asc' }]
  })

  return {
    locations: locations.map(loc => ({
      location_id: loc.id,
      name: loc.name,
      city_name: loc.cityName,
      is_airport: loc.isAirport,
      airport_code: loc.airportCode
    }))
  }
})

/**
 * 动态计算预订费用预估（游客也可调用）
 */
export const calculateBookingPrice = withResult(async (input: CalculateBookingPriceInput): Promise<CalculateBookingPriceOutput> => {
  const car = await prisma.car.findUnique({
    where: { id: input.car_id }
  })

  if (!car) {
    throw new Error('Vehicle not found.')
  }

  const { totalDays, rateType, rateAmount, totalPrice } = calculateRentalPrice(
    input.pickup_date,
    input.return_date,
    car.dailyRate.toNumber(),
    car.weeklyRate?.toNumber() ?? null,
    car.monthlyRate?.toNumber() ?? null
  )

  return {
    total_days: totalDays,
    rate_type: rateType,
    rate_amount: rateAmount,
    total_price: totalPrice,
    deposit_amount: car.depositAmount.toNumber()
  }
})

/**
 * 提交预订（仅限已登录的客户）
 */
export const submitBooking = requireRole([UserRole.CUSTOMER])(
  withResult(async (input: SubmitBookingInput): Promise<SubmitBookingOutput> => {
    const { userId } = getAuthContext()

    // 1. 验证客户状态
    const member = await prisma.member.findUnique({
      where: { id: userId }
    })
    if (!member || member.status !== 'ACTIVE') {
      throw new Error('Your account is inactive or does not exist.')
    }

    // 2. 验证取车时间不能在过去（基于服务器当前日期的 00:00:00 判断）
    const pickupDateObj = new Date(input.pickup_date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (pickupDateObj.getTime() < today.getTime()) {
      throw new Error('Pickup date cannot be in the past.')
    }

    // 3. 验证车辆有效性和状态
    const car = await prisma.car.findUnique({
      where: { id: input.car_id }
    })
    if (!car) {
      throw new Error('Vehicle not found.')
    }
    if (car.status !== 'AVAILABLE') {
      throw new Error('This vehicle is currently not available for booking.')
    }

    // 4. 验证网点状态
    const locations = await prisma.location.findMany({
      where: {
        id: { in: [input.pickup_location_id, input.dropoff_location_id] },
        status: 'ACTIVE'
      }
    })
    const pickupLoc = locations.find(l => l.id === input.pickup_location_id)
    const dropoffLoc = locations.find(l => l.id === input.dropoff_location_id)
    if (!pickupLoc || !dropoffLoc) {
      throw new Error('One or both selected locations are inactive or invalid.')
    }

    // 5. 计算价格
    const { totalDays, rateType, rateAmount, totalPrice } = calculateRentalPrice(
      input.pickup_date,
      input.return_date,
      car.dailyRate.toNumber(),
      car.weeklyRate?.toNumber() ?? null,
      car.monthlyRate?.toNumber() ?? null
    )

    // 6. 生成订单号
    const bookingCode = await generateUniqueBookingCode()

    // 7. 写入数据库
    const booking = await prisma.booking.create({
      data: {
        bookingCode,
        member: { connect: { id: userId } },
        car: { connect: { id: car.id } },
        pickupLocation: { connect: { id: pickupLoc.id } },
        dropoffLocation: { connect: { id: dropoffLoc.id } },
        pickupDate: pickupDateObj,
        returnDate: new Date(input.return_date),
        totalDays,
        oneWay: pickupLoc.id !== dropoffLoc.id,
        rateType,
        rateAmount,
        totalPrice,
        depositAmount: car.depositAmount,
        customerNameSnapshot: member.name || member.account,
        customerEmailSnapshot: member.email,
        customerPhoneSnapshot: member.phone,
        status: 'PENDING'
      }
    })

    return {
      booking_id: booking.id,
      booking_code: booking.bookingCode
    }
  })
)
