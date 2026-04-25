'use server'

// ===== Enums =====
/** 预订状态：待处理(PENDING) | 已确认(CONFIRMED) | 进行中(ACTIVE) | 已完成(COMPLETED) | 已取消(CANCELLED) */
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'

// ===== Data Structures =====
export interface BookingListItem {
  booking_id: string               // data-from: booking-id
  booking_code: string             // data-from: booking-bookingCode
  customer_name: string            // data-from: booking-customerNameSnapshot
  customer_email: string           // data-from: booking-customerEmailSnapshot
  customer_account: string         // data-from: member-account
  car_model_name: string           // data-from: car-modelName
  car_image_url: string            // data-from: car-primaryImageUrl
  pickup_date: string              // data-from: booking-pickupDate
  pickup_location_name: string     // data-from: location-name
  return_date: string              // data-from: booking-returnDate
  dropoff_location_name: string    // data-from: location-name
  total_price: number              // data-from: booking-totalPrice
  booking_status: BookingStatus    // data-from: booking-status
}

// ===== Input / Output =====
export interface GetBookingListInput {
  keyword?: string
  status?: BookingStatus
  page?: number
  page_size?: number
}

export interface GetBookingListOutput {
  list: BookingListItem[]
  total: number
}

export interface GetBookingExportListInput {
  keyword?: string
  status?: BookingStatus
}

export interface GetBookingExportListOutput {
  list: BookingListItem[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * 获取预订管理列表 (支持分页、筛选、搜索)
 */
export const getBookingList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetBookingListInput): Promise<GetBookingListOutput> => {
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20
    const skip = (page - 1) * pageSize

    // 处理枚举大小写陷阱
    const statusFilter = input.status 
      ? (input.status.toUpperCase() as BookingStatus) 
      : undefined

    const whereCondition = {
      ...(statusFilter && { status: statusFilter }),
      ...(input.keyword && {
        OR: [
          { bookingCode: { contains: input.keyword } },
          { member: { account: { contains: input.keyword } } }
        ]
      })
    }

    const [total, data] = await prisma.$transaction([
      prisma.booking.count({ where: whereCondition }),
      prisma.booking.findMany({
        where: whereCondition,
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          bookingCode: true,
          customerNameSnapshot: true,
          customerEmailSnapshot: true,
          pickupDate: true,
          returnDate: true,
          totalPrice: true,
          status: true,
          member: {
            select: { account: true }
          },
          car: {
            select: { modelName: true, primaryImageUrl: true }
          },
          pickupLocation: {
            select: { name: true }
          },
          dropoffLocation: {
            select: { name: true }
          }
        }
      })
    ])

    const list: BookingListItem[] = data.map((item) => ({
      booking_id: item.id,
      booking_code: item.bookingCode,
      customer_name: item.customerNameSnapshot,
      customer_email: item.customerEmailSnapshot,
      customer_account: item.member?.account ?? '',
      car_model_name: item.car?.modelName ?? '',
      car_image_url: item.car?.primaryImageUrl ?? '',
      pickup_date: item.pickupDate.toISOString(),
      pickup_location_name: item.pickupLocation?.name ?? '',
      return_date: item.returnDate.toISOString(),
      dropoff_location_name: item.dropoffLocation?.name ?? '',
      total_price: item.totalPrice.toNumber(),
      booking_status: item.status as BookingStatus
    }))

    return { list, total }
  })
)

/**
 * 获取用于超长或全部导出的预订列表 (不分页)
 */
export const getBookingExportList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetBookingExportListInput): Promise<GetBookingExportListOutput> => {
    // 处理枚举大小写陷阱
    const statusFilter = input.status 
      ? (input.status.toUpperCase() as BookingStatus) 
      : undefined

    const whereCondition = {
      ...(statusFilter && { status: statusFilter }),
      ...(input.keyword && {
        OR: [
          { bookingCode: { contains: input.keyword } },
          { member: { account: { contains: input.keyword } } }
        ]
      })
    }

    const data = await prisma.booking.findMany({
      where: whereCondition,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        bookingCode: true,
        customerNameSnapshot: true,
        customerEmailSnapshot: true,
        pickupDate: true,
        returnDate: true,
        totalPrice: true,
        status: true,
        member: {
          select: { account: true }
        },
        car: {
          select: { modelName: true, primaryImageUrl: true }
        },
        pickupLocation: {
          select: { name: true }
        },
        dropoffLocation: {
          select: { name: true }
        }
      }
    })

    const list: BookingListItem[] = data.map((item) => ({
      booking_id: item.id,
      booking_code: item.bookingCode,
      customer_name: item.customerNameSnapshot,
      customer_email: item.customerEmailSnapshot,
      customer_account: item.member?.account ?? '',
      car_model_name: item.car?.modelName ?? '',
      car_image_url: item.car?.primaryImageUrl ?? '',
      pickup_date: item.pickupDate.toISOString(),
      pickup_location_name: item.pickupLocation?.name ?? '',
      return_date: item.returnDate.toISOString(),
      dropoff_location_name: item.dropoffLocation?.name ?? '',
      total_price: item.totalPrice.toNumber(),
      booking_status: item.status as BookingStatus
    }))

    return { list }
  })
)
