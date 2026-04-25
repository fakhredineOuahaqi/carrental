'use server'

// ===== Enums =====

/** 会员状态：激活(ACTIVE) | 禁用(DISABLED) */
export type MemberStatus = 'ACTIVE' | 'DISABLED'

/** 预订状态：待处理(PENDING) | 已确认(CONFIRMED) | 进行中(ACTIVE) | 已完成(COMPLETED) | 已取消(CANCELLED) */
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'

// ===== Data Structures =====

export interface CustomerListItem {
  member_id: string               // data-from: member-id
  member_account: string          // data-from: member-account
  member_name: string | null      // data-from: member-name
  member_email: string            // data-from: member-email
  member_phone: string | null     // data-from: member-phone
  member_avatarUrl: string | null // data-from: member-avatarUrl
  member_status: MemberStatus     // data-from: member-status
  member_createdAt: string        // data-from: member-createdAt
  member_totalBookings: number    // aggregated
}

export interface CustomerBookingRecord {
  booking_id: string              // data-from: booking-id
  booking_code: string            // data-from: booking-bookingCode
  car_modelName: string           // data-from: car-modelName
  booking_pickupDate: string      // data-from: booking-pickupDate
  booking_returnDate: string      // data-from: booking-returnDate
  booking_totalPrice: number      // data-from: booking-totalPrice
  booking_status: BookingStatus   // data-from: booking-status
}

export interface CustomerDetail {
  member_id: string               // data-from: member-id
  member_account: string          // data-from: member-account
  member_name: string | null      // data-from: member-name
  member_email: string            // data-from: member-email
  member_phone: string | null     // data-from: member-phone
  member_avatarUrl: string | null // data-from: member-avatarUrl
  member_status: MemberStatus     // data-from: member-status
  member_createdAt: string        // data-from: member-createdAt
  bookings: CustomerBookingRecord[] // aggregated
}

// ===== Input / Output =====

export interface GetCustomerListInput {
  keyword?: string
  status?: MemberStatus
  page?: number
  pageSize?: number
}

export interface GetCustomerListOutput {
  list: CustomerListItem[]
  total: number
}

export interface GetCustomerDetailInput {
  member_id: string
}

export interface GetCustomerDetailOutput {
  customer: CustomerDetail
}

export interface DeleteCustomerInput {
  member_id: string
}

export interface DeleteCustomerOutput {
  success: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireAuth,
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * 获取客户列表 (Main customer management list view)
 */
export const getCustomerList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetCustomerListInput): Promise<GetCustomerListOutput> => {
    const page = input.page && input.page > 0 ? input.page : 1
    const take = input.pageSize && input.pageSize > 0 ? input.pageSize : 20
    const skip = (page - 1) * take

    const whereClause: any = {
      role: 'CUSTOMER', // 仅查询客户角色的成员
    }

    if (input.keyword && input.keyword.trim() !== '') {
      const kw = input.keyword.trim()
      whereClause.OR = [
        { account: { contains: kw } },
        { name: { contains: kw } },
        { email: { contains: kw } },
      ]
    }

    if (input.status) {
      whereClause.status = input.status
    }

    const [total, members] = await Promise.all([
      prisma.member.count({ where: whereClause }),
      prisma.member.findMany({
        where: whereClause,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          _count: {
            select: { bookings: true },
          },
        },
      }),
    ])

    const list: CustomerListItem[] = members.map(member => ({
      member_id: member.id,
      member_account: member.account,
      member_name: member.name,
      member_email: member.email,
      member_phone: member.phone,
      member_avatarUrl: member.avatarUrl,
      member_status: member.status as MemberStatus,
      member_createdAt: member.createdAt.toISOString(),
      member_totalBookings: member._count.bookings,
    }))

    return {
      list,
      total,
    }
  })
)

/**
 * 获取客户详情及完整预订记录 (Customer detail view showing profile summary and booking history)
 */
export const getCustomerDetail = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetCustomerDetailInput): Promise<GetCustomerDetailOutput> => {
    const member = await prisma.member.findUnique({
      where: { id: input.member_id },
      include: {
        bookings: {
          orderBy: { createdAt: 'desc' },
          include: {
            car: {
              select: { modelName: true },
            },
          },
        },
      },
    })

    if (!member || member.role !== 'CUSTOMER') {
      throw new Error('Customer not found')
    }

    const customer: CustomerDetail = {
      member_id: member.id,
      member_account: member.account,
      member_name: member.name,
      member_email: member.email,
      member_phone: member.phone,
      member_avatarUrl: member.avatarUrl,
      member_status: member.status as MemberStatus,
      member_createdAt: member.createdAt.toISOString(),
      bookings: member.bookings.map(booking => ({
        booking_id: booking.id,
        booking_code: booking.bookingCode,
        car_modelName: booking.car.modelName,
        booking_pickupDate: booking.pickupDate.toISOString(),
        booking_returnDate: booking.returnDate.toISOString(),
        booking_totalPrice: booking.totalPrice.toNumber(),
        booking_status: booking.status as BookingStatus,
      })),
    }

    return { customer }
  })
)

/**
 * 删除客户 (Deleting a customer is blocked when ACTIVE bookings exist)
 */
export const deleteCustomer = requireRole([UserRole.ADMIN])(
  withResult(async (input: DeleteCustomerInput): Promise<DeleteCustomerOutput> => {
    const member = await prisma.member.findUnique({
      where: { id: input.member_id }
    })

    if (!member) {
      throw new Error('Customer not found')
    }

    // 前置检查：该客户是否存在状态为 ACTIVE 的预订记录。如果存在，阻止删除 (根据业务域约束)
    const activeBookingsCount = await prisma.booking.count({
      where: {
        memberId: input.member_id,
        status: 'ACTIVE',
      },
    })

    if (activeBookingsCount > 0) {
      throw new Error('Deletion failed: This customer has active bookings.')
    }

    // 考虑到外键约束 (booking 的 memberId 为必填且受关联)，实施层级联删除以确保操作成功
    await prisma.$transaction([
      prisma.booking.deleteMany({
        where: { memberId: input.member_id },
      }),
      prisma.member.delete({
        where: { id: input.member_id },
      }),
    ])

    return { success: true }
  })
)
