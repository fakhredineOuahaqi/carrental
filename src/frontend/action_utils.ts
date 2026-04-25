import prisma from '@/tools/prisma'
// 导入导出 Part 1: 
// ===== 【必须】从 BaseActionFun 导入并 re-export，照抄不要改 =====
import {
  UnauthorizedError,
  ForbiddenError,
  authStorage,
  parseTokenBase,
  runWithAuth,
  signToken,
  hashPassword,
  withResult,
} from '@/@base/BaseActionFun'

export {
  UnauthorizedError,
  ForbiddenError,
  runWithAuth,
  authStorage,
  signToken,
  hashPassword,
  withResult,
}
// ===== 【必须】导入导出结束 =====

// 导入导出 Part 2: 
// 从action_utils.type导入 AuthContext + 所有定义的枚举类 并re-export
import {
  UserRole,
  UserStatus,
  type AuthContext,
} from './action_utils.type'

export { UserRole, UserStatus }
export type { AuthContext }
// 导入导出 Part 2 end

// ===== 内部方法 =====

/**
 * Parse JWT token and fetch user details from database
 * COT: Using 'member' table because UserRole.CUSTOMER matches memberrole.CUSTOMER in Prisma schema
 */
export async function parseToken(token: string): Promise<AuthContext | null> {
  const payload = await parseTokenBase(token)
  if (!payload) return null
  
  const user = await prisma.member.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      account: true,
      email: true,
      name: true,
      role: true,
      status: true,
    },
  })

  if (!user) return null

  return {
    userId: user.id,
    account: user.account,
    email: user.email,
    name: user.name,
    role: user.role as unknown as UserRole,
    status: user.status as unknown as UserStatus,
  }
}

// ===== 公共 API =====

/**
 * Wrapper to enforce authentication
 */
export function requireAuth() {
  return <TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn>
  ) => {
    return async (...args: TArgs): Promise<TReturn> => {
      const ctx = authStorage.getStore()
      if (!ctx) throw new UnauthorizedError('Please sign in to continue.')
      return fn(...args)
    }
  }
}

/**
 * Wrapper to enforce specific roles
 */
export function requireRole(
  roles: UserRole | UserRole[] | string | string[]
) {
  return <TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn>
  ) => {
    return async (...args: TArgs): Promise<TReturn> => {
      const ctx = authStorage.getStore()
      if (!ctx) throw new UnauthorizedError('Please sign in to continue.')

      const allowedRoles = Array.isArray(roles) ? roles : [roles]
      if (!allowedRoles.map(String).includes(String(ctx.role))) {
        throw new ForbiddenError('Access denied. You do not have permission to perform this action.')
      }

      return fn(...args)
    }
  }
}

/**
 * Get authentication context for the current request
 */
export function getAuthContext(): AuthContext {
  const ctx = authStorage.getStore()
  if (!ctx) throw new UnauthorizedError('Please sign in to continue.')
  return ctx
}

/**
 * Get current logged-in user ID
 */
export function getUserId(): string {
  return getAuthContext().userId
}

/**
 * Get current logged-in user role
 */
export function getRole(): UserRole {
  return getAuthContext().role
}

/**
 * Attempt to get current auth context without throwing errors
 */
export function tryGetAuthContext(): AuthContext | null {
  return authStorage.getStore() ?? null
}