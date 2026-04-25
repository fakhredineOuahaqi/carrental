'use server'

// ===== Enums =====
/** Booking Status: PENDING | CONFIRMED | ACTIVE | COMPLETED | CANCELLED */
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'

/** Rate Type: DAILY | WEEKLY | MONTHLY */
export type RateType = 'DAILY' | 'WEEKLY' | 'MONTHLY'

/** Transmission Type: MANUAL | AUTOMATIC */
export type TransmissionType = 'MANUAL' | 'AUTOMATIC'

/** Fuel Type: PETROL | DIESEL | HYBRID | ELECTRIC */
export type FuelType = 'PETROL' | 'DIESEL' | 'HYBRID' | 'ELECTRIC'

// ===== Data Structures =====
export interface BookingDetailData {
  booking_id: string               // data-from: booking-id
  booking_code: string             // data-from: booking-bookingCode
  booking_status: BookingStatus    // data-from: booking-status
  pickup_date: string              // data-from: booking-pickupDate
  return_date: string              // data-from: booking-returnDate
  total_days: number               // data-from: booking-totalDays
  one_way: boolean                 // data-from: booking-oneWay
  customer_message: string | null  // data-from: booking-customerMessage

  pickup_location_name: string     // data-from: location-name
  pickup_is_airport: boolean       // data-from: location-isAirport

  dropoff_location_name: string    // data-from: location-name
  dropoff_is_airport: boolean      // data-from: location-isAirport

  customer_name: string            // data-from: booking-customerNameSnapshot
  customer_email: string           // data-from: booking-customerEmailSnapshot
  customer_phone: string | null    // data-from: booking-customerPhoneSnapshot
  member_account: string           // data-from: member-account

  car_id: string                   // data-from: car-id
  car_model_name: string           // data-from: car-modelName
  car_primary_image_url: string    // data-from: car-primaryImageUrl
  car_category_name: string        // data-from: carcategory-name
  car_transmission: TransmissionType // data-from: car-transmission
  car_fuel_type: FuelType          // data-from: car-fuelType

  rate_type: RateType              // data-from: booking-rateType
  rate_amount: number              // data-from: booking-rateAmount
  total_price: number              // data-from: booking-totalPrice
  deposit_amount: number           // data-from: booking-depositAmount

  admin_notes: string | null       // data-from: booking-adminNotes
}

// ===== Input / Output =====
export interface GetBookingDetailInput {
  booking_id: string
}

export interface GetBookingDetailOutput {
  detail: BookingDetailData
}

export interface UpdateBookingStatusInput {
  booking_id: string
  booking_status: BookingStatus
}

export interface UpdateBookingStatusOutput {
  success: boolean
}

export interface UpdateAdminNotesInput {
  booking_id: string
  admin_notes: string
}

export interface UpdateAdminNotesOutput {
  success: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

export const getBookingDetail = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetBookingDetailInput): Promise<GetBookingDetailOutput> => {
    const booking = await prisma.booking.findUnique({
      where: { id: input.booking_id },
      include: {
        member: true,
        car: {
          include: {
            category: true
          }
        },
        pickupLocation: true,
        dropoffLocation: true
      }
    })

    if (!booking) {
      throw new Error('Booking not found')
    }

    const detail: BookingDetailData = {
      booking_id: booking.id,
      booking_code: booking.bookingCode,
      booking_status: booking.status as BookingStatus,
      pickup_date: booking.pickupDate.toISOString(),
      return_date: booking.returnDate.toISOString(),
      total_days: booking.totalDays,
      one_way: booking.oneWay,
      customer_message: booking.customerMessage,

      pickup_location_name: booking.pickupLocation.name,
      pickup_is_airport: booking.pickupLocation.isAirport,

      dropoff_location_name: booking.dropoffLocation.name,
      dropoff_is_airport: booking.dropoffLocation.isAirport,

      customer_name: booking.customerNameSnapshot,
      customer_email: booking.customerEmailSnapshot,
      customer_phone: booking.customerPhoneSnapshot,
      member_account: booking.member.account,

      car_id: booking.car.id,
      car_model_name: booking.car.modelName,
      car_primary_image_url: booking.car.primaryImageUrl,
      car_category_name: booking.car.category.name,
      car_transmission: booking.car.transmission as TransmissionType,
      car_fuel_type: booking.car.fuelType as FuelType,

      rate_type: booking.rateType as RateType,
      rate_amount: booking.rateAmount.toNumber(),
      total_price: booking.totalPrice.toNumber(),
      deposit_amount: booking.depositAmount.toNumber(),

      admin_notes: booking.adminNotes
    }

    return { detail }
  })
)

export const updateBookingStatus = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateBookingStatusInput): Promise<UpdateBookingStatusOutput> => {
    const { booking_id, booking_status: newStatus } = input

    const booking = await prisma.booking.findUnique({
      where: { id: booking_id },
      select: { status: true }
    })

    if (!booking) {
      throw new Error('Booking not found')
    }

    const currentStatus = booking.status as BookingStatus
    
    // Status transition rules defined in domain constraints
    const allowedTransitions: Record<BookingStatus, BookingStatus[]> = {
      'PENDING': ['CONFIRMED', 'CANCELLED'],
      'CONFIRMED': ['ACTIVE', 'CANCELLED'],
      'ACTIVE': ['COMPLETED', 'CANCELLED'],
      'COMPLETED': [],
      'CANCELLED': []
    }

    if (!allowedTransitions[currentStatus].includes(newStatus)) {
      throw new Error(`Invalid status transition from ${currentStatus} to ${newStatus}`)
    }

    await prisma.booking.update({
      where: { id: booking_id },
      data: { status: newStatus as any }
    })

    return { success: true }
  })
)

export const updateAdminNotes = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateAdminNotesInput): Promise<UpdateAdminNotesOutput> => {
    const { booking_id, admin_notes } = input

    const booking = await prisma.booking.findUnique({
      where: { id: booking_id },
      select: { id: true }
    })

    if (!booking) {
      throw new Error('Booking not found')
    }

    await prisma.booking.update({
      where: { id: booking_id },
      data: { adminNotes: admin_notes }
    })

    return { success: true }
  })
)
