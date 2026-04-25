'use server'

// ===== Enums =====
/** Member Role: Admin(ADMIN) | Customer(CUSTOMER) */
export type MemberRole = 'ADMIN' | 'CUSTOMER'

/** Member Status: Active(ACTIVE) | Disabled(DISABLED) */
export type MemberStatus = 'ACTIVE' | 'DISABLED'


// ===== Data Structures =====
export interface AdminSessionInfo {
  userId: string        // data-from: member-id
  account: string       // data-from: member-account
  email: string         // data-from: member-email
  name: string | null   // data-from: member-name
  role: MemberRole      // data-from: member-role
}


// ===== Input / Output =====
export interface AdminLoginInput {
  account: string
  password: string // Plain text password from frontend
}

export interface AdminLoginOutput {
  token: string
  session: AdminSessionInfo
}


// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  withResult, 
  hashPassword, 
  signToken
} from '@/backend/action_utils'


// ===== Actions =====
export const adminLogin = withResult(async (input: AdminLoginInput): Promise<AdminLoginOutput> => {
  const { account, password } = input

  if (!account || !password) {
    throw new Error('Account and password are required.')
  }

  // Find user by account
  const member = await prisma.member.findUnique({
    where: { account }
  })

  if (!member) {
    throw new Error('Invalid account or password.')
  }

  // Check role isolation: Only ADMIN can log in through this portal
  if (member.role !== 'ADMIN') {
    throw new Error('Unauthorized access. Admin privileges required.')
  }

  // Check status
  if (member.status !== 'ACTIVE') {
    throw new Error('This account has been disabled. Please contact system administrator.')
  }

  // Verify password
  const hashedInputPassword = hashPassword(password)
  if (member.password !== hashedInputPassword) {
    throw new Error('Invalid account or password.')
  }

  // Generate token
  const token = await signToken(member.id, member.role)

  return {
    token,
    session: {
      userId: member.id,
      account: member.account,
      email: member.email,
      name: member.name,
      role: member.role as MemberRole
    }
  }
})
