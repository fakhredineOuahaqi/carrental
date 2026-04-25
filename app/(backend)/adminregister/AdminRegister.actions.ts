'use server'

// ===== Enums =====
// No specific page-level enums required for this action.

// ===== Data Structures =====
export interface RegisterAdminInput {
  member_account: string
  member_email: string
  member_password: string
}

export interface RegisterAdminOutput {
  token: string
  user_id: string          // data-from: member-id
  member_account: string   // data-from: member-account
  member_email: string     // data-from: member-email
  member_role: string      // data-from: member-role
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  withResult,
  hashPassword,
  signToken
} from '@/backend/action_utils'

// ===== Actions =====
export const registerAdmin = withResult(
  async (input: RegisterAdminInput): Promise<RegisterAdminOutput> => {
    // 1. Validate uniqueness of account
    const existingAccount = await prisma.member.findUnique({
      where: { account: input.member_account },
      select: { id: true }
    })
    if (existingAccount) {
      throw new Error('Account name is already taken. Please choose another one.')
    }

    // 2. Validate uniqueness of email
    const existingEmail = await prisma.member.findUnique({
      where: { email: input.member_email },
      select: { id: true }
    })
    if (existingEmail) {
      throw new Error('Email address is already registered. Please use another email or log in.')
    }

    // 3. Hash the plain text password
    const hashedPassword = hashPassword(input.member_password)

    // 4. Create the ADMIN member
    const newAdmin = await prisma.member.create({
      data: {
        account: input.member_account,
        email: input.member_email,
        password: hashedPassword,
        role: 'ADMIN',
        status: 'ACTIVE',
      },
      select: {
        id: true,
        account: true,
        email: true,
        role: true,
      }
    })

    // 5. Generate authentication token for immediate login
    const token = await signToken(newAdmin.id, newAdmin.role)

    // 6. Return standard response
    return {
      token,
      user_id: newAdmin.id,
      member_account: newAdmin.account,
      member_email: newAdmin.email,
      member_role: newAdmin.role,
    }
  }
)
