'use server'

// ===== Enums =====
/** Inquiry Status: Unread(UNREAD) | Read(READ) */
export type InquiryStatus = 'UNREAD' | 'READ'

// ===== Data Structures =====
export interface ContactInquiryItem {
  inquiry_id: string          // data-from: contactinquiry-id
  inquiry_name: string        // data-from: contactinquiry-name
  inquiry_email: string       // data-from: contactinquiry-email
  inquiry_phone: string | null // data-from: contactinquiry-phone
  inquiry_subject: string     // data-from: contactinquiry-subject
  inquiry_message: string     // data-from: contactinquiry-message
  inquiry_status: InquiryStatus // data-from: contactinquiry-status
  created_at: string          // data-from: contactinquiry-createdAt
}

// ===== Input / Output =====
export interface SubmitContactInquiryInput {
  name: string
  email: string
  phone?: string | null
  subject: string
  message: string
}

export interface SubmitContactInquiryOutput {
  success: boolean
  inquiry_id: string          // data-from: contactinquiry-id
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  withResult
} from '@/frontend/action_utils'

// ===== Actions =====

/**
 * Submit a new contact inquiry
 * Public access (GUEST & CUSTOMER)
 */
export const submitContactInquiry = withResult(
  async (input: SubmitContactInquiryInput): Promise<SubmitContactInquiryOutput> => {
    // 1. Validate required fields
    if (!input.name?.trim()) {
      throw new Error('Please provide your full name.')
    }
    if (!input.email?.trim()) {
      throw new Error('Please provide a valid email address.')
    }
    if (!input.subject?.trim()) {
      throw new Error('Please provide a subject for your inquiry.')
    }
    if (!input.message?.trim()) {
      throw new Error('Please provide a message detailing your request.')
    }

    // 2. Create the inquiry in the database
    const inquiry = await prisma.contactinquiry.create({
      data: {
        name: input.name.trim(),
        email: input.email.trim(),
        phone: input.phone?.trim() || null,
        subject: input.subject.trim(),
        message: input.message.trim(),
        status: 'UNREAD', // Explicitly setting default status as per domain requirements
      },
      select: {
        id: true,
      }
    })

    // 3. Return success result
    return {
      success: true,
      inquiry_id: inquiry.id,
    }
  }
)
