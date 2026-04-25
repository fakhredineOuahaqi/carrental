/**
 * Authentication Type Definitions
 * Platform: frontend
 */

// ===== Enums =====

export enum UserRole {
  CUSTOMER = 'CUSTOMER',
}

/**
 * Account status from Prisma schema
 */
export enum UserStatus {
  ACTIVE = 'ACTIVE',
  DISABLED = 'DISABLED',
}

// ===== Type Definitions =====

export interface AuthContext {
  userId: string
  account: string
  email: string
  name: string | null
  role: UserRole
  status: UserStatus
}

/**
 * 401 Unauthorized Error
 */
export class UnauthorizedError extends Error {
  readonly statusCode = 401
  constructor(message = 'Please sign in to continue.') {
    super(message)
    this.name = 'UnauthorizedError'
    Object.setPrototypeOf(this, UnauthorizedError.prototype)
  }
}

/**
 * 403 Forbidden Error
 */
export class ForbiddenError extends Error {
  readonly statusCode = 403
  constructor(message = 'Access denied. You do not have permission to perform this action.') {
    super(message)
    this.name = 'ForbiddenError'
    Object.setPrototypeOf(this, ForbiddenError.prototype)
  }
}

// ===== Auth Method Signatures =====

/**
 * Wrapper to enforce authentication
 */
export declare function requireAuth(): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Wrapper to enforce specific roles
 * @param roles Supported enum values or strings
 */
export declare function requireRole(
  roles: UserRole | UserRole[] | string | string[]
): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Get authentication context for the current request
 */
export declare function getAuthContext(): AuthContext

/**
 * Get current logged-in user ID
 */
export declare function getUserId(): string

/**
 * Get current logged-in user role
 */
export declare function getRole(): UserRole

/**
 * Issue a JWT Token
 * @param userId User UUID
 * @param role User role string
 * @param expiresIn Expiration time, defaults to 7 days
 */
export declare function signToken(
  userId: string,
  role: string,
  expiresIn?: string
): Promise<string>

/**
 * Password Hashing
 * @param password Plain text password
 * @returns Hashed password
 */
export declare function hashPassword(password: string): string

/**
 * Attempt to get current auth context without throwing errors
 * @returns AuthContext if logged in, otherwise null
 */
export declare function tryGetAuthContext(): AuthContext | null

/**
 * Standard Response Wrapper
 * Automatically handles try-catch and provides consistent return types
 * 
 * @example
 * // Cancelling a booking (Role protected)
 * export const cancelBooking = requireRole(UserRole.CUSTOMER)(
 *   withResult(async (bookingId: string) => {
 *     const userId = getUserId();
 *     return await prisma.booking.update({
 *       where: { id: bookingId, memberId: userId },
 *       data: { status: 'CANCELLED' }
 *     })
 *   })
 * )
 *
 * @example
 * // Creating a new car booking (Data Relation syntax)
 * export const createBooking = requireAuth()(
 *   withResult(async (input: { carId: string, pickupId: string, dropoffId: string, days: number }) => {
 *     const userId = getUserId();
 *     const booking = await prisma.booking.create({
 *       data: {
 *         bookingCode: `BK-${Date.now()}`,
 *         member: { connect: { id: userId } },
 *         car: { connect: { id: input.carId } },
 *         pickupLocation: { connect: { id: input.pickupId } },
 *         dropoffLocation: { connect: { id: input.dropoffId } },
 *         pickupDate: new Date(),
 *         returnDate: new Date(), // Logic simplified for example
 *         totalDays: input.days,
 *         rateAmount: 0, // Should be calculated from car dailyRate
 *         totalPrice: 0,
 *         depositAmount: 0,
 *         customerNameSnapshot: 'John Doe',
 *         customerEmailSnapshot: 'john@example.com',
 *         status: 'PENDING'
 *       }
 *     })
 *     return { id: booking.id, code: booking.bookingCode }
 *   })
 * )
 */
export declare function withResult<TArgs extends any[], TData>(
  fn: (...args: TArgs) => Promise<TData>
): (
  ...args: TArgs
) => Promise<TData>