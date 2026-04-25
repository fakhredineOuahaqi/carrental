'use server'

// ===== Enums =====
/** Booking Status: Pending(PENDING) | Confirmed(CONFIRMED) | Active(ACTIVE) | Completed(COMPLETED) | Cancelled(CANCELLED) */
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'

// ===== Data Structures =====
export interface RecentBookingItem {
  id: string                    // data-from: booking-id
  bookingCode: string           // data-from: booking-bookingCode
  carPrimaryImageUrl: string    // data-from: car-primaryImageUrl
  carModelName: string          // data-from: car-modelName
  pickupDate: string            // data-from: booking-pickupDate
  returnDate: string            // data-from: booking-returnDate
  pickupCityName: string        // data-from: location-cityName
  dropoffCityName: string       // data-from: location-cityName
  status: BookingStatus         // data-from: booking-status
}

// ===== Input / Output =====
export interface GetDashboardStatsOutput {
  memberName: string | null     // data-from: member-name
  activeCount: number           // aggregated
  completedCount: number        // aggregated
  cancelledCount: number        // aggregated
  totalCount: number            // aggregated
}

export interface GetRecentBookingsInput {
  page?: number
  page_size?: number
}

export interface GetRecentBookingsOutput {
  list: RecentBookingItem[]
  total: number
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/frontend/action_utils'

// ===== Actions =====

export const getDashboardStats = requireRole([UserRole.CUSTOMER])(
  withResult(async (): Promise<GetDashboardStatsOutput> => {
    const { userId } = getAuthContext()

    const member = await prisma.member.findUnique({
      where: { id: userId },
      select: { name: true }
    })

    if (!member) {
      throw new Error('Customer account not found.')
    }

    const [activeCount, completedCount, cancelledCount, totalCount] = await Promise.all([
      prisma.booking.count({
        where: {
          memberId: userId,
          status: { in: ['PENDING', 'CONFIRMED', 'ACTIVE'] }
        }
      }),
      prisma.booking.count({
        where: {
          memberId: userId,
          status: 'COMPLETED'
        }
      }),
      prisma.booking.count({
        where: {
          memberId: userId,
          status: 'CANCELLED'
        }
      }),
      prisma.booking.count({
        where: {
          memberId: userId
        }
      })
    ])

    return {
      memberName: member.name,
      activeCount,
      completedCount,
      cancelledCount,
      totalCount
    }
  })
)

export const getRecentBookings = requireRole([UserRole.CUSTOMER])(
  withResult(async (input: GetRecentBookingsInput): Promise<GetRecentBookingsOutput> => {
    const { userId } = getAuthContext()
    
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20
    const skip = (page - 1) * pageSize

    const [items, total] = await Promise.all([
      prisma.booking.findMany({
        where: { memberId: userId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: pageSize,
        select: {
          id: true,
          bookingCode: true,
          pickupDate: true,
          returnDate: true,
          status: true,
          car: {
            select: {
              modelName: true,
              primaryImageUrl: true,
            }
          },
          pickupLocation: {
            select: { cityName: true }
          },
          dropoffLocation: {
            select: { cityName: true }
          }
        }
      }),
      prisma.booking.count({
        where: { memberId: userId }
      })
    ])

    const list: RecentBookingItem[] = items.map(item => ({
      id: item.id,
      bookingCode: item.bookingCode,
      carPrimaryImageUrl: item.car.primaryImageUrl,
      carModelName: item.car.modelName,
      pickupDate: item.pickupDate.toISOString(),
      returnDate: item.returnDate.toISOString(),
      pickupCityName: item.pickupLocation.cityName,
      dropoffCityName: item.dropoffLocation.cityName,
      status: item.status as BookingStatus
    }))

    return {
      list,
      total
    }
  })
)
