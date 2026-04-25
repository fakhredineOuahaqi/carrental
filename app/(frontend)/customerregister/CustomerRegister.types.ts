'use server'

// ===== Enums =====
/** Member Role: Customer(CUSTOMER) | Administrator(ADMIN) */
export type MemberRole = 'CUSTOMER' | 'ADMIN'

/** Member Status: Active(ACTIVE) | Disabled(DISABLED) */
export type MemberStatus = 'ACTIVE' | 'DISABLED'

/** Car Status: Available(AVAILABLE) | Unavailable(UNAVAILABLE) | In Maintenance(MAINTENANCE) */
export type CarStatus = 'AVAILABLE' | 'UNAVAILABLE' | 'MAINTENANCE'

/** Location Status: Active(ACTIVE) | Inactive(INACTIVE) */
export type LocationStatus = 'ACTIVE' | 'INACTIVE'

/** Booking Status: Pending(PENDING) | Confirmed(CONFIRMED) | Active(ACTIVE) | Completed(COMPLETED) | Cancelled(CANCELLED) */
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'

/** Booking Rate Type: Daily(DAILY) | Weekly(WEEKLY) | Monthly(MONTHLY) */
export type BookingRateType = 'DAILY' | 'WEEKLY' | 'MONTHLY'


// ===== Input / Output =====

export interface RegisterCustomerInput {
  register_account: string
  register_email: string
  register_password: string
}

export interface RegisterCustomerOutput {
  token: string           // aggregated
  member_id: string       // data-from: member-id
  member_account: string  // data-from: member-account
}


export interface SubmitDraftBookingInput {
  booking_carId: string
  booking_pickupLocationId: string
  booking_dropoffLocationId: string
  booking_pickupDate: string // ISO Date String
  booking_returnDate: string // ISO Date String
}

export interface SubmitDraftBookingOutput {
  booking_id: string      // data-from: booking-id
  booking_code: string    // data-from: booking-bookingCode
}


// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext, hashPassword, signToken, UserRole, withResult
} from '@/frontend/action_utils'


// ===== Actions =====

/**
 * Handle new customer registration
 * Validates unique constraints, creates active customer profile, and signs in automatically.
 */
export const registerCustomer = withResult(
  async (input: RegisterCustomerInput): Promise<RegisterCustomerOutput> => {
    // 1. Validate uniqueness of account username
    const existingAccount = await prisma.member.findUnique({
      where: { account: input.register_account }
    })
    if (existingAccount) {
      throw new Error('This account username is already taken. Please choose another one.')
    }

    // 2. Validate uniqueness of email address
    const existingEmail = await prisma.member.findUnique({
      where: { email: input.register_email }
    })
    if (existingEmail) {
      throw new Error('This email address is already registered. Please log in instead.')
    }

    // 3. Create the member record
    const hashedPassword = hashPassword(input.register_password)
    const newMember = await prisma.member.create({
      data: {
        account: input.register_account,
        email: input.register_email,
        password: hashedPassword,
        role: 'CUSTOMER',
        status: 'ACTIVE'
      }
    })

    // 4. Generate authentication token for immediate login
    const token = await signToken(newMember.id, newMember.role)

    return {
      token,
      member_id: newMember.id,
      member_account: newMember.account
    }
  }
)


/**
 * Handle draft booking submission (Used immediately after registration if a draft is detected)
 * Requires CUSTOMER role (implies execution happens right after registration token is set)
 */
export const submitDraftBooking = requireRole([UserRole.CUSTOMER])(
  withResult(async (input: SubmitDraftBookingInput): Promise<SubmitDraftBookingOutput> => {
    const { userId } = getAuthContext()

    // 1. Fetch relations and check boundaries
    const member = await prisma.member.findUnique({
      where: { id: userId }
    })
    if (!member) {
      throw new Error('User profile could not be verified.')
    }

    const car = await prisma.car.findUnique({
      where: { id: input.booking_carId }
    })
    if (!car || car.status !== 'AVAILABLE') {
      throw new Error('The selected vehicle is currently unavailable for booking.')
    }

    const pickupLocation = await prisma.location.findUnique({
      where: { id: input.booking_pickupLocationId }
    })
    if (!pickupLocation || pickupLocation.status !== 'ACTIVE') {
      throw new Error('The selected pick-up location is currently unavailable.')
    }

    const dropoffLocation = await prisma.location.findUnique({
      where: { id: input.booking_dropoffLocationId }
    })
    if (!dropoffLocation || dropoffLocation.status !== 'ACTIVE') {
      throw new Error('The selected drop-off location is currently unavailable.')
    }

    // 2. Date validations
    const pickupDate = new Date(input.booking_pickupDate)
    const returnDate = new Date(input.booking_returnDate)

    if (isNaN(pickupDate.getTime()) || isNaN(returnDate.getTime())) {
      throw new Error('Invalid travel dates provided.')
    }
    if (returnDate <= pickupDate) {
      throw new Error('Return date must be strictly after your pick-up date.')
    }

    // 3. Domain Logic: Derive values dynamically
    const msInDay = 1000 * 60 * 60 * 24
    let totalDays = Math.ceil((returnDate.getTime() - pickupDate.getTime()) / msInDay)
    if (totalDays < 1) totalDays = 1

    const isOneWay = pickupLocation.id !== dropoffLocation.id

    // Pricing calculation
    const dailyRate = car.dailyRate.toNumber()
    const weeklyRate = car.weeklyRate ? car.weeklyRate.toNumber() : null
    const monthlyRate = car.monthlyRate ? car.monthlyRate.toNumber() : null

    let rateType: BookingRateType = 'DAILY'
    let rateAmount = dailyRate
    let totalPrice = 0

    if (totalDays >= 30 && monthlyRate !== null) {
      rateType = 'MONTHLY'
      rateAmount = monthlyRate
      totalPrice = monthlyRate * Math.floor(totalDays / 30) + dailyRate * (totalDays % 30)
    } else if (totalDays >= 7 && weeklyRate !== null) {
      rateType = 'WEEKLY'
      rateAmount = weeklyRate
      totalPrice = weeklyRate * Math.floor(totalDays / 7) + dailyRate * (totalDays % 7)
    } else {
      rateType = 'DAILY'
      rateAmount = dailyRate
      totalPrice = dailyRate * totalDays
    }

    // Generate unique booking code
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '')
    let bookingCode = ''
    let isUnique = false
    let maxAttempts = 5

    while (!isUnique && maxAttempts > 0) {
      const randomChars = Math.random().toString(36).substring(2, 6).toUpperCase()
      bookingCode = `BK${dateStr}${randomChars}`
      const existing = await prisma.booking.findUnique({ where: { bookingCode } })
      if (!existing) isUnique = true
      maxAttempts--
    }

    if (!isUnique) {
      throw new Error('Unable to generate unique booking system code. Please retry.')
    }

    // 4. Create Booking Snapshot
    const booking = await prisma.booking.create({
      data: {
        bookingCode,
        memberId: userId,
        carId: car.id,
        pickupLocationId: pickupLocation.id,
        dropoffLocationId: dropoffLocation.id,
        pickupDate,
        returnDate,
        totalDays,
        oneWay: isOneWay,
        rateType,
        rateAmount,
        totalPrice,
        depositAmount: car.depositAmount.toNumber(), // Safe numeric write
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
