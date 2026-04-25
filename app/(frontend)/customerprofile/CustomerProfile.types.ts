'use server'

// ===== Enums =====
// No specific enums required for this page's direct data structures based on Prisma schema

// ===== Data Structures =====
export interface CustomerProfileInfo {
  member_id: string          // data-from: member-id
  member_name: string | null // data-from: member-name
  member_email: string       // data-from: member-email
  member_phone: string | null// data-from: member-phone
}

// ===== Input / Output =====
export interface UpdateProfileInput {
  member_name: string
  member_email: string
  member_phone: string
}

export interface UpdatePasswordInput {
  current_password: string
  new_password: string
  confirm_password: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  hashPassword,
  UserRole
} from '@/frontend/action_utils'

// ===== Actions =====

/**
 * Get current customer's profile information
 */
export const getCustomerProfile = requireRole([UserRole.CUSTOMER])(
  withResult(async (): Promise<CustomerProfileInfo> => {
    const { userId } = getAuthContext()
    
    const user = await prisma.member.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true
      }
    })

    if (!user) {
      throw new Error('User profile not found.')
    }

    return {
      member_id: user.id,
      member_name: user.name,
      member_email: user.email,
      member_phone: user.phone
    }
  })
)

/**
 * Update personal information (Name, Email, Phone)
 */
export const updateCustomerProfile = requireRole([UserRole.CUSTOMER])(
  withResult(async (input: UpdateProfileInput): Promise<CustomerProfileInfo> => {
    const { userId } = getAuthContext()

    if (!input.member_email || input.member_email.trim() === '') {
      throw new Error('Primary email address is required.')
    }

    // Check if the new email is already taken by another user
    const existingEmailUser = await prisma.member.findFirst({
      where: {
        email: input.member_email.trim(),
        id: { not: userId }
      }
    })

    if (existingEmailUser) {
      throw new Error('This email address is already registered to another account.')
    }

    const updatedUser = await prisma.member.update({
      where: { id: userId },
      data: {
        name: input.member_name.trim() || null,
        email: input.member_email.trim(),
        phone: input.member_phone.trim() || null
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true
      }
    })

    return {
      member_id: updatedUser.id,
      member_name: updatedUser.name,
      member_email: updatedUser.email,
      member_phone: updatedUser.phone
    }
  })
)

/**
 * Update security credentials (Password)
 */
export const updateCustomerPassword = requireRole([UserRole.CUSTOMER])(
  withResult(async (input: UpdatePasswordInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()

    if (!input.current_password || !input.new_password || !input.confirm_password) {
      throw new Error('All password fields are required.')
    }

    if (input.new_password !== input.confirm_password) {
      throw new Error('New password and confirmation do not match.')
    }

    const user = await prisma.member.findUnique({
      where: { id: userId },
      select: { password: true }
    })

    if (!user) {
      throw new Error('User account not found.')
    }

    const hashedCurrentPassword = hashPassword(input.current_password)
    
    if (hashedCurrentPassword !== user.password) {
      throw new Error('Authentication failed: Incorrect current password.')
    }

    await prisma.member.update({
      where: { id: userId },
      data: {
        password: hashPassword(input.new_password)
      }
    })

    return { success: true }
  })
)
