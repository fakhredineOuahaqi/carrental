'use server'

// ===== Enums =====
/** 状态：激活(ACTIVE) | 停用(INACTIVE) */
export type LocationStatus = 'ACTIVE' | 'INACTIVE'

// ===== Data Structures =====
export interface LocationItem {
  location_id: string                 // data-from: location-id
  location_name: string               // data-from: location-name
  location_slug: string               // data-from: location-slug
  location_cityName: string           // data-from: location-cityName
  location_address: string | null     // data-from: location-address
  location_isAirport: boolean         // data-from: location-isAirport
  location_airportName: string | null // data-from: location-airportName
  location_airportCode: string | null // data-from: location-airportCode
  location_status: LocationStatus     // data-from: location-status
  location_imageUrl: string | null    // data-from: location-imageUrl
  location_description: string | null // data-from: location-description
  location_shortNote: string | null   // data-from: location-shortNote
  display_order: number               // data-from: location-displayOrder
}

// ===== Input / Output =====
export interface GetLocationListInput {
  keyword?: string
  status?: LocationStatus
  page?: number
  pageSize?: number
}

export interface GetLocationListOutput {
  list: LocationItem[]
  total: number
}

export interface SaveLocationInput {
  location_id?: string
  location_name: string
  location_cityName: string
  location_address?: string | null
  location_isAirport: boolean
  location_airportName?: string | null
  location_airportCode?: string | null
  location_status: LocationStatus
  location_imageUrl?: string | null
  location_description?: string | null
  location_shortNote?: string | null
}

export interface DeleteLocationInput {
  location_id: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Helper Functions =====
function generateSlug(text: string): string {
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

// ===== Actions =====
export const getLocationList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetLocationListInput): Promise<GetLocationListOutput> => {
    const { keyword, status, page = 1, pageSize = 20 } = input
    const skip = (Math.max(1, page) - 1) * pageSize
    const take = pageSize

    const where: any = {}
    
    if (status) {
      where.status = status
    }
    
    if (keyword && keyword.trim()) {
      where.OR = [
        { name: { contains: keyword.trim() } },
        { cityName: { contains: keyword.trim() } }
      ]
    }

    const [total, records] = await prisma.$transaction([
      prisma.location.count({ where }),
      prisma.location.findMany({
        where,
        skip,
        take,
        orderBy: [
          { displayOrder: 'asc' },
          { createdAt: 'asc' }
        ]
      })
    ])

    const list: LocationItem[] = records.map(record => ({
      location_id: record.id,
      location_name: record.name,
      location_slug: record.slug,
      location_cityName: record.cityName,
      location_address: record.address,
      location_isAirport: record.isAirport,
      location_airportName: record.airportName,
      location_airportCode: record.airportCode,
      location_status: record.status as LocationStatus,
      location_imageUrl: record.imageUrl,
      location_description: record.description,
      location_shortNote: record.shortNote,
      display_order: record.displayOrder
    }))

    return { total, list }
  })
)

export const getLocationById = requireRole([UserRole.ADMIN])(
  withResult(async (locationId: string): Promise<LocationItem> => {
    const record = await prisma.location.findUnique({
      where: { id: locationId }
    })

    if (!record) {
      throw new Error('Location not found')
    }

    return {
      location_id: record.id,
      location_name: record.name,
      location_slug: record.slug,
      location_cityName: record.cityName,
      location_address: record.address,
      location_isAirport: record.isAirport,
      location_airportName: record.airportName,
      location_airportCode: record.airportCode,
      location_status: record.status as LocationStatus,
      location_imageUrl: record.imageUrl,
      location_description: record.description,
      location_shortNote: record.shortNote,
      display_order: record.displayOrder
    }
  })
)

export const saveLocation = requireRole([UserRole.ADMIN])(
  withResult(async (input: SaveLocationInput): Promise<LocationItem> => {
    const isAirport = typeof input.location_isAirport === 'boolean' ? input.location_isAirport : false
    const airportName = isAirport && input.location_airportName?.trim() ? input.location_airportName.trim() : null
    const airportCode = isAirport && input.location_airportCode?.trim() ? input.location_airportCode.trim().toUpperCase() : null

    if (isAirport && (!airportName || !airportCode)) {
      throw new Error('Airport name and code are required for an airport location.')
    }

    const data = {
      name: input.location_name.trim(),
      cityName: input.location_cityName.trim(),
      address: input.location_address?.trim() || null,
      isAirport,
      airportName,
      airportCode,
      status: (input.location_status === 'ACTIVE' ? 'ACTIVE' : 'INACTIVE') as any,
      imageUrl: input.location_imageUrl?.trim() || null,
      description: input.location_description?.trim() || null,
      shortNote: input.location_shortNote?.trim() || null,
    }

    let savedRecord;

    if (input.location_id) {
      const existing = await prisma.location.findUnique({
        where: { id: input.location_id }
      })
      if (!existing) {
        throw new Error('Target location not found.')
      }
      
      const duplicateName = await prisma.location.findUnique({
        where: { name: data.name }
      })
      if (duplicateName && duplicateName.id !== input.location_id) {
        throw new Error('A location with this name already exists.')
      }

      savedRecord = await prisma.location.update({
        where: { id: input.location_id },
        data
      })
    } else {
      const duplicateName = await prisma.location.findUnique({
        where: { name: data.name }
      })
      if (duplicateName) {
        throw new Error('A location with this name already exists.')
      }

      let slug = generateSlug(data.name)
      const duplicateSlug = await prisma.location.findUnique({ where: { slug } })
      if (duplicateSlug) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`
      }

      savedRecord = await prisma.location.create({
        data: {
          ...data,
          slug,
          displayOrder: 0
        }
      })
    }

    return {
      location_id: savedRecord.id,
      location_name: savedRecord.name,
      location_slug: savedRecord.slug,
      location_cityName: savedRecord.cityName,
      location_address: savedRecord.address,
      location_isAirport: savedRecord.isAirport,
      location_airportName: savedRecord.airportName,
      location_airportCode: savedRecord.airportCode,
      location_status: savedRecord.status as LocationStatus,
      location_imageUrl: savedRecord.imageUrl,
      location_description: savedRecord.description,
      location_shortNote: savedRecord.shortNote,
      display_order: savedRecord.displayOrder
    }
  })
)

export const deleteLocation = requireRole([UserRole.ADMIN])(
  withResult(async (input: DeleteLocationInput): Promise<{ success: boolean }> => {
    const { location_id } = input

    const existingLocation = await prisma.location.findUnique({
      where: { id: location_id }
    })

    if (!existingLocation) {
      throw new Error('Location not found')
    }

    // Checking for related active, pending, or confirmed bookings
    const blockingBookingsCount = await prisma.booking.count({
      where: {
        OR: [
          { pickupLocationId: location_id },
          { dropoffLocationId: location_id }
        ],
        status: {
          in: ['PENDING', 'CONFIRMED', 'ACTIVE']
        }
      }
    })

    if (blockingBookingsCount > 0) {
      throw new Error('Cannot delete location because it is tied to active, confirmed, or pending bookings.')
    }

    await prisma.location.delete({
      where: { id: location_id }
    })

    return { success: true }
  })
)
