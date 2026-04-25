'use server'

// ===== Enums =====
/** Status of the booking: Pending (PENDING) | Confirmed (CONFIRMED) | Active (ACTIVE) | Completed (COMPLETED) | Cancelled (CANCELLED) */
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'

/** Rate Type: Daily (DAILY) | Weekly (WEEKLY) | Monthly (MONTHLY) */
export type BookingRateType = 'DAILY' | 'WEEKLY' | 'MONTHLY'

/** Transmission Type: Manual (MANUAL) | Automatic (AUTOMATIC) */
export type TransmissionType = 'MANUAL' | 'AUTOMATIC'

/** Fuel Type: Petrol (PETROL) | Diesel (DIESEL) | Hybrid (HYBRID) | Electric (ELECTRIC) */
export type FuelType = 'PETROL' | 'DIESEL' | 'HYBRID' | 'ELECTRIC'


// ===== Data Structures =====
export interface CustomerBookingDetailData {
  booking_id: string                 // data-from: booking-id
  booking_code: string               // data-from: booking-bookingCode
  booking_status: BookingStatus      // data-from: booking-status

  car_primary_image_url: string      // data-from: car-primaryImageUrl
  car_category_name: string          // data-from: carcategory-name
  car_model_name: string             // data-from: car-modelName
  car_transmission: TransmissionType // data-from: car-transmission
  car_fuel_type: FuelType            // data-from: car-fuelType
  car_seats: number                  // data-from: car-seats

  booking_total_days: number         // data-from: booking-totalDays
  booking_rate_type: BookingRateType // data-from: booking-rateType
  booking_one_way: boolean           // data-from: booking-oneWay

  pickup_location_name: string       // data-from: location-name
  pickup_date: string                // data-from: booking-pickupDate
  dropoff_location_name: string      // data-from: location-name
  dropoff_date: string               // data-from: booking-returnDate

  booking_rate_amount: number        // data-from: booking-rateAmount
  booking_deposit_amount: number     // data-from: booking-depositAmount
  booking_total_price: number        // data-from: booking-totalPrice

  customer_name_snapshot: string         // data-from: booking-customerNameSnapshot
  customer_email_snapshot: string        // data-from: booking-customerEmailSnapshot
  customer_phone_snapshot: string | null // data-from: booking-customerPhoneSnapshot
}


// ===== Input / Output =====
export interface GetCustomerBookingDetailInput {
  booking_id: string
}

export interface GetCustomerBookingDetailOutput {
  detail: CustomerBookingDetailData
}

export interface CancelCustomerBookingInput {
  booking_id: string
}

export interface CancelCustomerBookingOutput {
  success: boolean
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
export const getCustomerBookingDetail = requireRole([UserRole.CUSTOMER])(
  withResult(async (input: GetCustomerBookingDetailInput): Promise<GetCustomerBookingDetailOutput> => {
    const { userId } = getAuthContext()

    const booking = await prisma.booking.findFirst({
      where: {
        id: input.booking_id,
        memberId: userId
      },
      include: {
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
      throw new Error('Booking not found or you do not have permission to view it.')
    }

    return {
      detail: {
        booking_id: booking.id,
        booking_code: booking.bookingCode,
        booking_status: booking.status as BookingStatus,

        car_primary_image_url: booking.car.primaryImageUrl,
        car_category_name: booking.car.category.name,
        car_model_name: booking.car.modelName,
        car_transmission: booking.car.transmission as TransmissionType,
        car_fuel_type: booking.car.fuelType as FuelType,
        car_seats: booking.car.seats,

        booking_total_days: booking.totalDays,
        booking_rate_type: booking.rateType as BookingRateType,
        booking_one_way: booking.oneWay,

        pickup_location_name: booking.pickupLocation.name,
        pickup_date: booking.pickupDate.toISOString(),
        dropoff_location_name: booking.dropoffLocation.name,
        dropoff_date: booking.returnDate.toISOString(),

        booking_rate_amount: booking.rateAmount.toNumber(),
        booking_deposit_amount: booking.depositAmount.toNumber(),
        booking_total_price: booking.totalPrice.toNumber(),

        customer_name_snapshot: booking.customerNameSnapshot,
        customer_email_snapshot: booking.customerEmailSnapshot,
        customer_phone_snapshot: booking.customerPhoneSnapshot,
      }
    }
  })
)

export const cancelCustomerBooking = requireRole([UserRole.CUSTOMER])(
  withResult(async (input: CancelCustomerBookingInput): Promise<CancelCustomerBookingOutput> => {
    const { userId } = getAuthContext()

    const booking = await prisma.booking.findFirst({
      where: {
        id: input.booking_id,
        memberId: userId
      },
      select: {
        id: true,
        status: true
      }
    })

    if (!booking) {
      throw new Error('Booking not found or you do not have permission to modify it.')
    }

    if (booking.status !== 'PENDING' && booking.status !== 'CONFIRMED') {
      throw new Error('Cancellation is only available when the booking status is PENDING or CONFIRMED.')
    }

    await prisma.booking.update({
      where: {
        id: booking.id
      },
      data: {
        status: 'CANCELLED'
      }
    })

    return { success: true }
  })
)
