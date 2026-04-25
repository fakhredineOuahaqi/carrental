'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** 状态：可用(AVAILABLE) | 不可用(UNAVAILABLE) | 维护中(MAINTENANCE) */
export type CarStatus = 'AVAILABLE' | 'UNAVAILABLE' | 'MAINTENANCE'

/** 变速箱：手动(MANUAL) | 自动(AUTOMATIC) */
export type TransmissionType = 'MANUAL' | 'AUTOMATIC'

/** 燃料：汽油(PETROL) | 柴油(DIESEL) | 混动(HYBRID) | 电动(ELECTRIC) */
export type FuelType = 'PETROL' | 'DIESEL' | 'HYBRID' | 'ELECTRIC'

// ===== Data Structures =====

export interface CategoryOption {
  value: string // data-from: carcategory-id
  label: string // data-from: carcategory-name
}

export interface AmenitiesJson {
  items?: string[] // data-comment: 车辆配置列表
}

export interface CarGalleryItem {
  id?: string        // data-from: carimage-id
  imageUrl: string   // data-from: carimage-imageUrl
  altText: string | null // data-from: carimage-altText
  sortOrder: number  // data-from: carimage-sortOrder
}

export interface CarListItem {
  id: string                  // data-from: car-id
  modelName: string           // data-from: car-modelName
  year: number | null         // data-from: car-year
  primaryImageUrl: string     // data-from: car-primaryImageUrl
  categoryId: string          // data-from: car-categoryId
  categoryName: string        // data-from: carcategory-name
  transmission: TransmissionType // data-from: car-transmission
  fuelType: FuelType          // data-from: car-fuelType
  seats: number               // data-from: car-seats
  dailyRate: number           // data-from: car-dailyRate
  depositAmount: number       // data-from: car-depositAmount
  status: CarStatus           // data-from: car-status
  hasActiveBookings: boolean  // aggregated: count of PENDING/CONFIRMED/ACTIVE bookings
}

export interface CarDetail {
  id: string                  // data-from: car-id
  categoryId: string          // data-from: car-categoryId
  modelName: string           // data-from: car-modelName
  slug: string                // data-from: car-slug
  shortDescription: string | null // data-from: car-shortDescription
  description: string | null  // data-from: car-description
  primaryImageUrl: string     // data-from: car-primaryImageUrl
  year: number | null         // data-from: car-year
  color: string | null        // data-from: car-color
  engine: string | null       // data-from: car-engine
  transmission: TransmissionType // data-from: car-transmission
  fuelType: FuelType          // data-from: car-fuelType
  seats: number               // data-from: car-seats
  doors: number               // data-from: car-doors
  luggage: number             // data-from: car-luggage
  dailyRate: number           // data-from: car-dailyRate
  weeklyRate: number | null   // data-from: car-weeklyRate
  monthlyRate: number | null  // data-from: car-monthlyRate
  depositAmount: number       // data-from: car-depositAmount
  minimumAge: number          // data-from: car-minimumAge
  mileagePolicyText: string | null // data-from: car-mileagePolicyText
  fuelPolicyText: string | null    // data-from: car-fuelPolicyText
  insuranceNote: string | null     // data-from: car-insuranceNote
  driverLicenseRequirement: string | null // data-from: car-driverLicenseRequirement
  amenitiesJson: AmenitiesJson | null // data-from: car-amenitiesJson
  featured: boolean           // data-from: car-featured
  sortOrder: number           // data-from: car-sortOrder
  status: CarStatus           // data-from: car-status
  gallery: CarGalleryItem[]   // data-from: carimage
}

// ===== Input / Output =====

export interface GetCarListInput {
  keyword?: string
  categoryId?: string
  status?: CarStatus
  page?: number
  pageSize?: number
}

export interface GetCarListOutput {
  list: CarListItem[]
  total: number
}

export interface CarFormInput {
  categoryId: string
  modelName: string
  slug: string
  shortDescription: string | null
  description: string | null
  primaryImageUrl: string
  year: number | null
  color: string | null
  engine: string | null
  transmission: TransmissionType
  fuelType: FuelType
  seats: number
  doors: number
  luggage: number
  dailyRate: number
  weeklyRate: number | null
  monthlyRate: number | null
  depositAmount: number
  minimumAge: number
  mileagePolicyText: string | null
  fuelPolicyText: string | null
  insuranceNote: string | null
  driverLicenseRequirement: string | null
  amenitiesJson: AmenitiesJson | null
  featured: boolean
  sortOrder: number
  status: CarStatus
  gallery: CarGalleryItem[]
}

export interface UpdateCarInput extends CarFormInput {
  id: string
}

export interface DeleteCarInput {
  id: string
}

// ===== Actions =====

/**
 * Get category options for filtering and form dropdowns
 */
export const getCarCategoryOptions = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<CategoryOption[]> => {
    const categories = await prisma.carcategory.findMany({
      orderBy: { displayOrder: 'asc' },
      select: { id: true, name: true }
    })
    return categories.map(c => ({
      value: c.id,
      label: c.name
    }))
  })
)

/**
 * Get paginated list of cars
 */
export const getCarList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetCarListInput): Promise<GetCarListOutput> => {
    const skip = ((input.page || 1) - 1) * (input.pageSize || 20)
    const take = input.pageSize || 20

    const whereClause: any = {}
    if (input.keyword) {
      whereClause.modelName = { contains: input.keyword }
    }
    if (input.categoryId) {
      whereClause.categoryId = input.categoryId
    }
    if (input.status) {
      whereClause.status = input.status
    }

    const [total, cars] = await Promise.all([
      prisma.car.count({ where: whereClause }),
      prisma.car.findMany({
        where: whereClause,
        include: {
          category: {
            select: { name: true }
          },
          _count: {
            select: {
              bookings: {
                where: { status: { in: ['PENDING', 'CONFIRMED', 'ACTIVE'] } }
              }
            }
          }
        },
        orderBy: [
          { sortOrder: 'asc' },
          { createdAt: 'desc' }
        ],
        skip,
        take
      })
    ])

    const list = cars.map(car => ({
      id: car.id,
      modelName: car.modelName,
      year: car.year,
      primaryImageUrl: car.primaryImageUrl,
      categoryId: car.categoryId,
      categoryName: car.category.name,
      transmission: car.transmission as TransmissionType,
      fuelType: car.fuelType as FuelType,
      seats: car.seats,
      dailyRate: car.dailyRate.toNumber(),
      depositAmount: car.depositAmount.toNumber(),
      status: car.status as CarStatus,
      hasActiveBookings: car._count.bookings > 0
    }))

    return { total, list }
  })
)

/**
 * Get single car details for editing
 */
export const getCarDetail = requireRole([UserRole.ADMIN])(
  withResult(async (id: string): Promise<CarDetail> => {
    const car = await prisma.car.findUnique({
      where: { id },
      include: {
        gallery: {
          orderBy: { sortOrder: 'asc' }
        }
      }
    })

    if (!car) {
      throw new Error('Vehicle not found')
    }

    return {
      id: car.id,
      categoryId: car.categoryId,
      modelName: car.modelName,
      slug: car.slug,
      shortDescription: car.shortDescription,
      description: car.description,
      primaryImageUrl: car.primaryImageUrl,
      year: car.year,
      color: car.color,
      engine: car.engine,
      transmission: car.transmission as TransmissionType,
      fuelType: car.fuelType as FuelType,
      seats: car.seats,
      doors: car.doors,
      luggage: car.luggage,
      dailyRate: car.dailyRate.toNumber(),
      weeklyRate: car.weeklyRate?.toNumber() ?? null,
      monthlyRate: car.monthlyRate?.toNumber() ?? null,
      depositAmount: car.depositAmount.toNumber(),
      minimumAge: car.minimumAge,
      mileagePolicyText: car.mileagePolicyText,
      fuelPolicyText: car.fuelPolicyText,
      insuranceNote: car.insuranceNote,
      driverLicenseRequirement: car.driverLicenseRequirement,
      amenitiesJson: car.amenitiesJson as unknown as AmenitiesJson | null,
      featured: car.featured,
      sortOrder: car.sortOrder,
      status: car.status as CarStatus,
      gallery: car.gallery.map(g => ({
        id: g.id,
        imageUrl: g.imageUrl,
        altText: g.altText,
        sortOrder: g.sortOrder
      }))
    }
  })
)

/**
 * Create a new car
 */
export const createCar = requireRole([UserRole.ADMIN])(
  withResult(async (input: CarFormInput): Promise<{ id: string }> => {
    // Verify slug uniqueness
    const existingSlug = await prisma.car.findUnique({ where: { slug: input.slug } })
    if (existingSlug) {
      throw new Error('The URL slug is already in use. Please choose another.')
    }

    const createdCar = await prisma.car.create({
      data: {
        categoryId: input.categoryId,
        modelName: input.modelName,
        slug: input.slug,
        shortDescription: input.shortDescription,
        description: input.description,
        primaryImageUrl: input.primaryImageUrl,
        year: input.year,
        color: input.color,
        engine: input.engine,
        transmission: input.transmission,
        fuelType: input.fuelType,
        seats: input.seats,
        doors: input.doors,
        luggage: input.luggage,
        dailyRate: input.dailyRate,
        weeklyRate: input.weeklyRate ?? null,
        monthlyRate: input.monthlyRate ?? null,
        depositAmount: input.depositAmount,
        minimumAge: input.minimumAge,
        mileagePolicyText: input.mileagePolicyText,
        fuelPolicyText: input.fuelPolicyText,
        insuranceNote: input.insuranceNote,
        driverLicenseRequirement: input.driverLicenseRequirement,
        amenitiesJson: input.amenitiesJson as any,
        featured: input.featured,
        sortOrder: input.sortOrder,
        status: input.status,
        gallery: {
          create: input.gallery.map(g => ({
            imageUrl: g.imageUrl,
            altText: g.altText,
            sortOrder: g.sortOrder
          }))
        }
      }
    })

    return { id: createdCar.id }
  })
)

/**
 * Update an existing car
 */
export const updateCar = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateCarInput): Promise<{ id: string }> => {
    // Verify slug uniqueness against other cars
    const existingSlug = await prisma.car.findUnique({ where: { slug: input.slug } })
    if (existingSlug && existingSlug.id !== input.id) {
      throw new Error('The URL slug is already in use by another vehicle.')
    }

    await prisma.$transaction(async (tx) => {
      // 1. Update core car info
      await tx.car.update({
        where: { id: input.id },
        data: {
          categoryId: input.categoryId,
          modelName: input.modelName,
          slug: input.slug,
          shortDescription: input.shortDescription,
          description: input.description,
          primaryImageUrl: input.primaryImageUrl,
          year: input.year,
          color: input.color,
          engine: input.engine,
          transmission: input.transmission,
          fuelType: input.fuelType,
          seats: input.seats,
          doors: input.doors,
          luggage: input.luggage,
          dailyRate: input.dailyRate,
          weeklyRate: input.weeklyRate ?? null,
          monthlyRate: input.monthlyRate ?? null,
          depositAmount: input.depositAmount,
          minimumAge: input.minimumAge,
          mileagePolicyText: input.mileagePolicyText,
          fuelPolicyText: input.fuelPolicyText,
          insuranceNote: input.insuranceNote,
          driverLicenseRequirement: input.driverLicenseRequirement,
          amenitiesJson: input.amenitiesJson as any,
          featured: input.featured,
          sortOrder: input.sortOrder,
          status: input.status
        }
      })

      // 2. Synchronize gallery: delete existing and recreate to match input
      await tx.carimage.deleteMany({
        where: { carId: input.id }
      })

      if (input.gallery && input.gallery.length > 0) {
        await tx.carimage.createMany({
          data: input.gallery.map(g => ({
            carId: input.id,
            imageUrl: g.imageUrl,
            altText: g.altText,
            sortOrder: g.sortOrder
          }))
        })
      }
    })

    return { id: input.id }
  })
)

/**
 * Delete a car
 */
export const deleteCar = requireRole([UserRole.ADMIN])(
  withResult(async (input: DeleteCarInput): Promise<{ success: boolean }> => {
    // Domain Check: Cars referenced by ACTIVE, CONFIRMED, or PENDING bookings cannot be deleted
    const activeBookingsCount = await prisma.booking.count({
      where: {
        carId: input.id,
        status: { in: ['PENDING', 'CONFIRMED', 'ACTIVE'] }
      }
    })

    if (activeBookingsCount > 0) {
      throw new Error('Cannot delete this vehicle because it has active or pending bookings.')
    }

    await prisma.$transaction(async (tx) => {
      // 1. Cascade delete gallery images
      await tx.carimage.deleteMany({
        where: { carId: input.id }
      })

      // 2. Delete the car
      await tx.car.delete({
        where: { id: input.id }
      })
    })

    return { success: true }
  })
)
