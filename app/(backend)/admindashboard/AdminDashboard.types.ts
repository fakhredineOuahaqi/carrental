'use server'

// ===== Enums =====

/** 预订状态：待处理(PENDING) | 已确认(CONFIRMED) | 进行中(ACTIVE) | 已完成(COMPLETED) | 已取消(CANCELLED) */
export type DashboardBookingStatus = 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'

/** 咨询状态：未读(UNREAD) | 已读(READ) */
export type DashboardInquiryStatus = 'UNREAD' | 'READ'

// ===== Data Structures =====

export interface DashboardKpis {
  kpi_total_revenue: number       // aggregated (sum of booking.totalPrice where status = COMPLETED)
  kpi_active_rentals: number      // aggregated (count of booking where status = ACTIVE)
  kpi_total_bookings: number      // aggregated (count of all bookings)
  kpi_total_cars: number          // aggregated (count of all cars)
  kpi_available_cars: number      // aggregated (count of car where status = AVAILABLE)
  kpi_maintenance_cars: number    // aggregated (count of car where status = MAINTENANCE)
  kpi_total_customers: number     // aggregated (count of member where role = CUSTOMER)
}

export interface DashboardBookingItem {
  booking_id: string              // data-from: booking-id
  booking_bookingCode: string     // data-from: booking-bookingCode
  member_name: string | null      // data-from: member-name
  member_account: string          // data-from: member-account
  car_modelName: string           // data-from: car-modelName
  booking_pickupDate: string      // data-from: booking-pickupDate
  booking_returnDate: string      // data-from: booking-returnDate
  booking_status: DashboardBookingStatus // data-from: booking-status
  booking_totalPrice: number      // data-from: booking-totalPrice
}

export interface DashboardInquiryItem {
  inquiry_id: string              // data-from: contactinquiry-id
  inquiry_name: string            // data-from: contactinquiry-name
  inquiry_subject: string         // data-from: contactinquiry-subject
  inquiry_createdAt: string       // data-from: contactinquiry-createdAt
}

// ===== Input / Output =====

export interface GetDashboardKpisOutput {
  kpis: DashboardKpis
}

export interface GetRecentBookingsInput {
  limit?: number
}

export interface GetRecentBookingsOutput {
  list: DashboardBookingItem[]
}

export interface GetUnreadInquiriesInput {
  limit?: number
}

export interface GetUnreadInquiriesOutput {
  list: DashboardInquiryItem[]
  total_unread: number
}

export interface ExportDashboardReportOutput {
  kpis: DashboardKpis
  recent_bookings: DashboardBookingItem[]
  generated_at: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

export const getAdminDashboardKpis = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<GetDashboardKpisOutput> => {
    // Total Revenue (Only completed bookings)
    const revenueAggr = await prisma.booking.aggregate({
      _sum: {
        totalPrice: true
      },
      where: {
        status: 'COMPLETED'
      }
    })

    // Counts
    const activeRentalsCount = await prisma.booking.count({
      where: { status: 'ACTIVE' }
    })

    const totalBookingsCount = await prisma.booking.count()

    const carsGroup = await prisma.car.groupBy({
      by: ['status'],
      _count: true
    })

    const totalCars = carsGroup.reduce((acc, curr) => acc + curr._count, 0)
    const availableCars = carsGroup.find(c => c.status === 'AVAILABLE')?._count || 0
    const maintenanceCars = carsGroup.find(c => c.status === 'MAINTENANCE')?._count || 0

    const totalCustomersCount = await prisma.member.count({
      where: { role: 'CUSTOMER' }
    })

    return {
      kpis: {
        kpi_total_revenue: revenueAggr._sum.totalPrice?.toNumber() || 0,
        kpi_active_rentals: activeRentalsCount,
        kpi_total_bookings: totalBookingsCount,
        kpi_total_cars: totalCars,
        kpi_available_cars: availableCars,
        kpi_maintenance_cars: maintenanceCars,
        kpi_total_customers: totalCustomersCount
      }
    }
  })
)

export const getAdminRecentBookings = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetRecentBookingsInput): Promise<GetRecentBookingsOutput> => {
    const take = input.limit || 10

    const bookings = await prisma.booking.findMany({
      take,
      orderBy: {
        createdAt: 'desc'
      },
      select: {
        id: true,
        bookingCode: true,
        pickupDate: true,
        returnDate: true,
        status: true,
        totalPrice: true,
        member: {
          select: {
            name: true,
            account: true
          }
        },
        car: {
          select: {
            modelName: true
          }
        }
      }
    })

    const mappedList: DashboardBookingItem[] = bookings.map(b => ({
      booking_id: b.id,
      booking_bookingCode: b.bookingCode,
      member_name: b.member.name,
      member_account: b.member.account,
      car_modelName: b.car.modelName,
      booking_pickupDate: b.pickupDate.toISOString(),
      booking_returnDate: b.returnDate.toISOString(),
      booking_status: b.status as DashboardBookingStatus,
      booking_totalPrice: b.totalPrice.toNumber()
    }))

    return {
      list: mappedList
    }
  })
)

export const getAdminUnreadInquiries = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetUnreadInquiriesInput): Promise<GetUnreadInquiriesOutput> => {
    const take = input.limit || 5

    const [inquiries, totalUnread] = await Promise.all([
      prisma.contactinquiry.findMany({
        where: {
          status: 'UNREAD'
        },
        take,
        orderBy: {
          createdAt: 'desc'
        },
        select: {
          id: true,
          name: true,
          subject: true,
          createdAt: true
        }
      }),
      prisma.contactinquiry.count({
        where: {
          status: 'UNREAD'
        }
      })
    ])

    const mappedList: DashboardInquiryItem[] = inquiries.map(i => ({
      inquiry_id: i.id,
      inquiry_name: i.name,
      inquiry_subject: i.subject,
      inquiry_createdAt: i.createdAt.toISOString()
    }))

    return {
      list: mappedList,
      total_unread: totalUnread
    }
  })
)

export const exportAdminDashboardReport = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<ExportDashboardReportOutput> => {
    // Reuse existing actions for data assembly
    const kpisResult = await getAdminDashboardKpis()
    const bookingsResult = await getAdminRecentBookings({ limit: 50 }) // Fetch top 50 for the export

    return {
      kpis: kpisResult.kpis,
      recent_bookings: bookingsResult.list,
      generated_at: new Date().toISOString()
    }
  })
)
