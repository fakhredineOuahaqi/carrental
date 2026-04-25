/**
 * Authentication Type Definitions
 * Platform: backend
 */

// ===== Enum Definitions =====
export enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER',
}

// ===== Type Definitions =====
export interface AuthContext {
  userId: string;
  account: string;
  email: string;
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
  constructor(message = 'Insufficient permissions to perform this action') {
    super(message);
    this.name = 'ForbiddenError';
    Object.setPrototypeOf(this, ForbiddenError.prototype);
  }
}

// ===== Authentication Method Signatures =====

/**
 * Wrapper that enforces authentication
 */
export declare function requireAuth(): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Wrapper that enforces specific roles
 * @param roles Supports enum values, arrays, or strings
 */
export declare function requireRole(
  roles: UserRole | UserRole[] | string | string[]
): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Gets the authentication context for the current request
 */
export declare function getAuthContext(): AuthContext;

/**
 * Gets the current logged-in user ID
 */
export declare function getUserId(): string;

/**
 * Gets the current logged-in user role
 */
export declare function getRole(): UserRole;

/**
 * Signs a JWT Token
 * @param userId User ID
 * @param role User Role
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
 * @returns SHA256 hashed password
 */
export declare function hashPassword(password: string): string;

/**
 * Attempts to get the current authentication context (does not throw)
 * @returns AuthContext if logged in, null otherwise
 */
export declare function tryGetAuthContext(): AuthContext | null;

/**
 * Standard Result Wrapper
 * Automatically handles try-catch and standardizes output
 * 
 * @example
 * // Example: Deleting a car (Admin Only)
 * export const deleteCar = requireRole(UserRole.ADMIN)(
 *   withResult(async (carId: string) => {
 *     await prisma.car.delete({ where: { id: carId } })
 *     return { success: true }
 *   })
 * )
 *
 * @example
 * // Example: Creating a booking with relation syntax
 * // Note: For create/update, use `connect` for relations as per Prisma best practices.
 * export const createBooking = requireAuth()(
 *   withResult(async (input: { carId: string, pickupLocationId: string, dropoffLocationId: string, days: number }) => {
 *     const userId = getUserId();
 *     const booking = await prisma.booking.create({
 *       data: {
 *         bookingCode: `BK-${Date.now()}`,
 *         totalDays: input.days,
 *         customerNameSnapshot: 'John Doe',
 *         customerEmailSnapshot: 'john@example.com',
 *         rateAmount: 50.00,
 *         totalPrice: 50.00 * input.days,
 *         depositAmount: 200.00,
 *         member: { connect: { id: userId } },
 *         car: { connect: { id: input.carId } },
 *         pickupLocation: { connect: { id: input.pickupLocationId } },
 *         dropoffLocation: { connect: { id: input.dropoffLocationId } },
 *         pickupDate: new Date(),
 *         returnDate: new Date(),
 *       }
 *     })
 *     return booking
 *   })
 * )
 */
export declare function withResult<TArgs extends any[], TData>(
  fn: (...args: TArgs) => Promise<TData>
): (
  ...args: TArgs
) => Promise<TData>;