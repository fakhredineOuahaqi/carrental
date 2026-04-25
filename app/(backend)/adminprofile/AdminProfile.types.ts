'use server'

// ===== Enums =====
// No specific enums required for this page's Output based on requirements, 
// but we define MemberStatus for clarity if needed.
/** Status: Active(ACTIVE) | Disabled(DISABLED) */
export type MemberStatus = 'ACTIVE' | 'DISABLED'

// ===== Data Structures =====
export interface AdminProfileData {
  member_id: string        // data-from: member-id
  member_account: string   // data-from: member-account
  member_email: string     // data-from: member-email
  member_name: string | null // data-from: member-name
  member_avatarUrl: string | null // data-from: member-avatarUrl
  member_createdAt: string // data-from: member-createdAt
}

// ===== Input / Output =====
export interface GetAdminProfileOutput {
  profile: AdminProfileData
}

export interface UpdateAdminProfileInput {
  member_email: string
  member_name: string | null
  member_avatarUrl: string | null
}

export interface UpdateAdminProfileOutput {
  success: boolean
}

export interface UpdateAdminPasswordInput {
  current_password_plain: string
  new_password_plain: string
}

export interface UpdateAdminPasswordOutput {
  success: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, 
  getAuthContext, 
  withResult, 
  hashPassword, 
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * Retrieves the profile information for the currently logged-in Admin
 */
export const getAdminProfile = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<GetAdminProfileOutput> => {
    const { userId } = getAuthContext()

    const admin = await prisma.member.findUnique({
      where: { id: userId },
      select: {
        id: true,
        account: true,
        email: true,
        name: true,
        avatarUrl: true,
        createdAt: true,
      }
    })

    if (!admin) {
      throw new Error('Admin profile not found')
    }

    return {
      profile: {
        member_id: admin.id,
        member_account: admin.account,
        member_email: admin.email,
        member_name: admin.name,
        member_avatarUrl: admin.avatarUrl,
        member_createdAt: admin.createdAt.toISOString(),
      }
    }
  })
)

/**
 * Updates the general profile information for the currently logged-in Admin
 */
export const updateAdminProfile = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateAdminProfileInput): Promise<UpdateAdminProfileOutput> => {
    const { userId } = getAuthContext()

    // Ensure email is unique if it is being changed
    const existingEmailUser = await prisma.member.findUnique({
      where: { email: input.member_email },
      select: { id: true }
    })

    if (existingEmailUser && existingEmailUser.id !== userId) {
      throw new Error('This email address is already in use by another account.')
    }

    await prisma.member.update({
      where: { id: userId },
      data: {
        email: input.member_email,
        name: input.member_name,
        avatarUrl: input.member_avatarUrl,
      }
    })

    return { success: true }
  })
)

/**
 * Updates the password for the currently logged-in Admin
 */
export const updateAdminPassword = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateAdminPasswordInput): Promise<UpdateAdminPasswordOutput> => {
    const { userId } = getAuthContext()

    const admin = await prisma.member.findUnique({
      where: { id: userId },
      select: { password: true }
    })

    if (!admin) {
      throw new Error('Admin profile not found')
    }

    const hashedCurrentPassword = hashPassword(input.current_password_plain)
    
    if (admin.password !== hashedCurrentPassword) {
      throw new Error('The current password you entered is incorrect.')
    }

    const hashedNewPassword = hashPassword(input.new_password_plain)

    await prisma.member.update({
      where: { id: userId },
      data: { password: hashedNewPassword }
    })

    return { success: true }
  })
)
