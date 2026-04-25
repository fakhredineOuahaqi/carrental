'use server'

// ===== Enums =====

/** 
 * 预订状态：待处理(PENDING) | 已确认(CONFIRMED) | 进行中(ACTIVE) | 已完成(COMPLETED) | 已取消(CANCELLED) 
 */
export type CustomerBookingStatus = 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'

/**
 * 列表查询状态过滤条件（包含"全部"）
 */
export type CustomerBookingFilterStatus = CustomerBookingStatus | 'ALL'


// ===== Data Structures =====

export interface CustomerBookingItem {
  booking_id: string                    // data-from: booking-id
  booking_code: string                  // data-from: booking-bookingCode
  booking_status: CustomerBookingStatus // data-from: booking-status
  booking_pickup_date: string           // data-from: booking-pickupDate
  booking_return_date: string           // data-from: booking-returnDate
  booking_total_price: string           // data-from: booking-totalPrice
  car_model_name: string                // data-from: car-modelName
  car_primary_image_url: string         // data-from: car-primaryImageUrl
  pickup_location_name: string          // data-from: location-name
  dropoff_location_name: string         // data-from: location-name
}


// ===== Input / Output =====

export interface GetCustomerBookingsInput {
  status?: CustomerBookingFilterStatus
  page?: number
  page_size?: number
}

export interface GetCustomerBookingsOutput {
  list: CustomerBookingItem[]
  total: number
}


// ===== Imports =====

import prisma from '@/tools/prisma'
import {
  requireRole,
  getUserId,
  withResult,
  UserRole
} from '@/frontend/action_utils'


// ===== Actions =====

/**
 * 获取当前登录客户的预订记录列表
 * 用于 F14 Customer Bookings 页面展示预订网格及状态过滤
 */
export const getCustomerBookings = requireRole([UserRole.CUSTOMER])(
  withResult(async (input: GetCustomerBookingsInput): Promise<GetCustomerBookingsOutput> => {
    const userId = getUserId()
    const { status, page = 1, page_size = 20 } = input
    
    const skip = (page - 1) * page_size
    const take = page_size

    // 构建查询条件，严格隔离为当前登录客户
    const whereClause: any = {
      memberId: userId
    }

    if (status && status !== 'ALL') {
      // 确保从前端传来的 status 是大写的枚举合法值
      whereClause.status = status.toUpperCase()
    }

    // 事务并行查询总数和分页列表数据
    const [total, records] = await prisma.$transaction([
      prisma.booking.count({ where: whereClause }),
      prisma.booking.findMany({
        where: whereClause,
        skip,
        take,
        orderBy: {
          createdAt: 'desc' // 默认按创建时间倒序（最新的预订排前面）
        },
        select: {
          id: true,
          bookingCode: true,
          status: true,
          pickupDate: true,
          returnDate: true,
          totalPrice: true,
          car: {
            select: {
              modelName: true,
              primaryImageUrl: true
            }
          },
          pickupLocation: {
            select: {
              name: true
            }
          },
          dropoffLocation: {
            select: {
              name: true
            }
          }
        }
      })
    ])

    const list: CustomerBookingItem[] = records.map(record => ({
      booking_id: record.id,
      booking_code: record.bookingCode,
      booking_status: record.status as CustomerBookingStatus,
      booking_pickup_date: record.pickupDate.toISOString(),
      booking_return_date: record.returnDate.toISOString(),
      booking_total_price: record.totalPrice.toString(), // Decimal 转换为字符串供前端展示
      car_model_name: record.car.modelName,
      car_primary_image_url: record.car.primaryImageUrl,
      pickup_location_name: record.pickupLocation.name,
      dropoff_location_name: record.dropoffLocation.name
    }))

    return {
      list,
      total
    }
  })
)
