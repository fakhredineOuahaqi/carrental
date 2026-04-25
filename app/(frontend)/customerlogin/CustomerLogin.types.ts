'use server'

// ===== Enums =====
/** Member Role: Customer(CUSTOMER) | Admin(ADMIN) */
export type MemberRole = 'CUSTOMER' | 'ADMIN'

/** Member Status: Active(ACTIVE) | Disabled(DISABLED) */
export type MemberStatus = 'ACTIVE' | 'DISABLED'

// ===== Data Structures =====
export interface CurrentCustomer {
  member_id: string         // data-from: member-id
  member_account: string    // data-from: member-account
  member_email: string      // data-from: member-email
  member_name: string | null// data-from: member-name
  member_role: MemberRole   // data-from: member-role
}

// ===== Input / Output =====
export interface LoginCustomerInput {
  identifier: string        // Email or Account ID
  password: string          // Plain text password
}

export interface LoginCustomerOutput {
  token: string
  user: CurrentCustomer
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import { withResult, hashPassword, signToken } from '@/frontend/action_utils'

// ===== Actions =====
export const loginCustomer = withResult(
  async (input: LoginCustomerInput): Promise<LoginCustomerOutput> => {
    // 1. Find user by email or account (ignoring case usually handled by DB collation, but we pass exactly what user typed)
    const user = await prisma.member.findFirst({
      where: {
        OR: [
          { email: input.identifier },
          { account: input.identifier }
        ]
      }
    })

    // 2. Guard: User exists
    if (!user) {
      throw new Error('Invalid account or password.')
    }

    // 3. Guard: Role verification (Customers cannot log in to Admin portal, Admins cannot log in to Customer portal)
    if (user.role !== 'CUSTOMER') {
      throw new Error('Invalid account or password.')
    }

    // 4. Guard: Status verification
    if (user.status !== 'ACTIVE') {
      throw new Error('This account has been disabled. Please contact support.')
    }

    // 5. Guard: Password verification
    const hashedAttempt = hashPassword(input.password)
    if (hashedAttempt !== user.password) {
      throw new Error('Invalid account or password.')
    }

    // 6. Issue Token
    const token = await signToken(user.id, user.role)

    // 7. Return consistent structure
    return {
      token,
      user: {
        member_id: user.id,
        member_account: user.account,
        member_email: user.email,
        member_name: user.name,
        member_role: user.role as MemberRole,
      }
    }
  }
)
