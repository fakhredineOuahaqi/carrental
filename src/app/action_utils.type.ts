/**
 * Authentication Type Definitions
 * Platform: app
 */

// ===== Enum Definitions =====

/**
 * User roles defined in the system
 */
export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN',
}

// ===== Type Definitions =====

/**
 * Authentication Context representing the current logged-in user
 */
export interface AuthContext {
  userId: string;
  account: string;
  email: string;
  name: string | null;
  role: UserRole;
}

/**
 * 401 Unauthorized Error
 */
export class UnauthorizedError extends Error {
  readonly statusCode = 401;
  constructor(message = 'Please log in first') {
    super(message);
    this.name = 'UnauthorizedError';
    Object.setPrototypeOf(this, UnauthorizedError.prototype);
  }
}

/**
 * 403 Forbidden Error
 */
export class ForbiddenError extends Error {
  readonly statusCode = 403;
  constructor(message = 'Permission denied, insufficient privileges to perform this action') {
    super(message);
    this.name = 'ForbiddenError';
    Object.setPrototypeOf(this, ForbiddenError.prototype);
  }
}

// ===== Authentication Method Signatures =====

/**
 * Wrapper to enforce authentication
 */
export declare function requireAuth(): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Wrapper to enforce specific roles
 * @param roles Supports enum values, arrays, or strings
 */
export declare function requireRole(
  roles: UserRole | UserRole[] | string | string[]
): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Get the authentication context for the current request
 */
export declare function getAuthContext(): AuthContext;

/**
 * Get the current logged-in user ID
 */
export declare function getUserId(): string;

/**
 * Get the current logged-in user role
 */
export declare function getRole(): UserRole;

/**
 * Issue a JWT Token
 * @param userId User ID (UUID)
 * @param role User role
 * @param expiresIn Expiration time, default 7 days
 */
export declare function signToken(
  userId: string,
  role: string,
  expiresIn?: string
): Promise<string>;

/**
 * Password Hashing
 * @param password Plain text password
 * @returns Hashed password
 */
export declare function hashPassword(password: string): string;

/**
 * Try to get the current authentication context without throwing errors
 * @returns AuthContext if logged in, otherwise null
 */
export declare function tryGetAuthContext(): AuthContext | null;

/**
 * Standard Response Wrapper
 * Automatically handles try-catch and standardizes return types
 * 
 * @example
 * // Delete a car category (Admin only)
 * export const deleteCategory = requireRole(UserRole.ADMIN)(
 *   withResult(async (id: string) => {
 *     await prisma.carcategory.delete({ where: { id } })
 *     return { success: true }
 *   })
 * )
 *
 * @example
 * // Create a booking
 * // Note: For foreign keys with @relation, use `connect` syntax instead of raw IDs in data.
 * export const createBooking = requireAuth()(
 *   withResult(async (input: { carId: string, pickupLocationId: string, dropoffLocationId: string, pickupDate: Date, returnDate: Date }) => {
 *     const userId = getUserId();
 *     const booking = await prisma.booking.create({
 *       data: {
 *         bookingCode: `BK-${Date.now()}`,
 *         member: { connect: { id: userId } },
 *         car: { connect: { id: input.carId } },
 *         pickupLocation: { connect: { id: input.pickupLocationId } },
 *         dropoffLocation: { connect: { id: input.dropoffLocationId } },
 *         pickupDate: input.pickupDate,
 *         returnDate: input.returnDate,
 *         totalDays: 1, // Logic calculated here
 *         rateAmount: 50.00,
 *         totalPrice: 50.00,
 *         depositAmount: 200.00,
 *         customerNameSnapshot: "John Doe",
 *         customerEmailSnapshot: "john@example.com",
 *         status: 'PENDING'
 *       }
 *     })
 *     return booking
 *   })
 * )
 */
export declare function withResult<TArgs extends any[], TData>(
  fn: (...args: TArgs) => Promise<TData>
): (...args: TArgs) => Promise<TData>;