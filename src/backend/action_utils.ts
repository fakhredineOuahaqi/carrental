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
  type AuthContext,
} from './action_utils.type'

export { UserRole }
export type { AuthContext }
// 导入导出 Part 2 end

// ===== 内部方法 =====

/**
 * Parses the token and retrieves the user from the database
 * COT: Target table is 'member' because its role enum (memberrole) matches UserRole values (CUSTOMER, ADMIN).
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
      role: true,
    },
  })

  if (!user) return null

  return {
    userId: user.id,
    account: user.account,
    email: user.email,
    role: user.role as unknown as UserRole,
  }
}

// ===== 公共 API =====

/**
 * Wrapper that enforces authentication
 */
export function requireAuth() {
  return <TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn>
  ) => {
    return async (...args: TArgs): Promise<TReturn> => {
      const ctx = authStorage.getStore()
      if (!ctx) throw new UnauthorizedError()
      return fn(...args)
    }
  }
}

/**
 * Wrapper that enforces specific roles
 */
export function requireRole(
  roles: UserRole | UserRole[] | string | string[]
) {
  return <TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn>
  ) => {
    return async (...args: TArgs): Promise<TReturn> => {
      const ctx = authStorage.getStore()
      if (!ctx) throw new UnauthorizedError()

      const allowedRoles = Array.isArray(roles) ? roles : [roles]
      if (!allowedRoles.map(String).includes(String(ctx.role))) {
        throw new ForbiddenError()
      }

      return fn(...args)
    }
  }
}

/**
 * Gets the authentication context for the current request
 */
export function getAuthContext(): AuthContext {
  const ctx = authStorage.getStore()
  if (!ctx) throw new UnauthorizedError()
  return ctx
}

/**
 * Gets the current logged-in user ID
 */
export function getUserId(): string {
  return getAuthContext().userId
}

/**
 * Gets the current logged-in user role
 */
export function getRole(): UserRole {
  return getAuthContext().role
}

/**
 * Attempts to get the current authentication context (does not throw)
 */
export function tryGetAuthContext(): AuthContext | null {
  return authStorage.getStore() ?? null
}