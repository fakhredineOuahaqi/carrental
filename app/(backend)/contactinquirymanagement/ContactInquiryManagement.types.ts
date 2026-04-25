'use server'

// ===== Enums =====

/** Status: Unread(UNREAD) | Read(READ) */
export type InquiryStatus = 'UNREAD' | 'READ'

/** Filter Status: All(ALL) | Unread(UNREAD) | Read(READ) */
export type InquiryFilterStatus = 'ALL' | 'UNREAD' | 'READ'

// ===== Data Structures =====

export interface ContactInquiryItem {
  inquiry_id: string            // data-from: contactinquiry-id
  inquiry_name: string          // data-from: contactinquiry-name
  inquiry_email: string         // data-from: contactinquiry-email
  inquiry_subject: string       // data-from: contactinquiry-subject
  inquiry_status: InquiryStatus // data-from: contactinquiry-status
  inquiry_createdAt: string     // data-from: contactinquiry-createdAt
}

export interface ContactInquiryDetail {
  inquiry_id: string            // data-from: contactinquiry-id
  inquiry_name: string          // data-from: contactinquiry-name
  inquiry_email: string         // data-from: contactinquiry-email
  inquiry_phone: string | null  // data-from: contactinquiry-phone
  inquiry_subject: string       // data-from: contactinquiry-subject
  inquiry_message: string       // data-from: contactinquiry-message
  inquiry_status: InquiryStatus // data-from: contactinquiry-status
  inquiry_createdAt: string     // data-from: contactinquiry-createdAt
}

// ===== Input / Output =====

export interface GetInquiryMetricsOutput {
  metrics_totalCount: number    // aggregated
  metrics_unreadCount: number   // aggregated
  metrics_readCount: number     // aggregated
}

export interface GetInquiryListInput {
  inquiry_keyword?: string
  inquiry_statusFilter?: InquiryFilterStatus
  page?: number
  page_size?: number
}

export interface GetInquiryListOutput {
  list: ContactInquiryItem[]
  total: number
}

export interface GetInquiryDetailInput {
  inquiry_id: string
}

export interface GetInquiryDetailOutput {
  detail: ContactInquiryDetail
}

export interface UpdateInquiryStatusInput {
  inquiry_id: string
  inquiry_status: InquiryStatus
}

export interface UpdateInquiryStatusOutput {
  success: boolean
}

export interface DeleteInquiryInput {
  inquiry_id: string
}

export interface DeleteInquiryOutput {
  success: boolean
}

// ===== Imports =====

import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * Get inquiry metrics for the top overview cards
 */
export const getInquiryMetrics = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<GetInquiryMetricsOutput> => {
    const [totalCount, unreadCount, readCount] = await prisma.$transaction([
      prisma.contactinquiry.count(),
      prisma.contactinquiry.count({ where: { status: 'UNREAD' } }),
      prisma.contactinquiry.count({ where: { status: 'READ' } }),
    ])

    return {
      metrics_totalCount: totalCount,
      metrics_unreadCount: unreadCount,
      metrics_readCount: readCount,
    }
  })
)

/**
 * Get paginated and filtered list of contact inquiries
 */
export const getInquiryList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetInquiryListInput): Promise<GetInquiryListOutput> => {
    const { 
      inquiry_keyword, 
      inquiry_statusFilter, 
      page = 1, 
      page_size = 20 
    } = input

    const skip = (page - 1) * page_size
    const take = page_size

    const whereCondition: Record<string, any> = {}

    if (inquiry_statusFilter && inquiry_statusFilter !== 'ALL') {
      whereCondition.status = inquiry_statusFilter
    }

    if (inquiry_keyword && inquiry_keyword.trim() !== '') {
      const keyword = inquiry_keyword.trim()
      whereCondition.OR = [
        { name: { contains: keyword } },
        { email: { contains: keyword } },
        { subject: { contains: keyword } },
      ]
    }

    const [total, records] = await prisma.$transaction([
      prisma.contactinquiry.count({ where: whereCondition }),
      prisma.contactinquiry.findMany({
        where: whereCondition,
        orderBy: { createdAt: 'desc' },
        skip,
        take,
      }),
    ])

    const list: ContactInquiryItem[] = records.map((record) => ({
      inquiry_id: record.id,
      inquiry_name: record.name,
      inquiry_email: record.email,
      inquiry_subject: record.subject,
      inquiry_status: record.status as InquiryStatus,
      inquiry_createdAt: record.createdAt.toISOString(),
    }))

    return {
      list,
      total,
    }
  })
)

/**
 * Get specific inquiry details. Automatically marks UNREAD inquiries as READ upon viewing.
 */
export const getInquiryDetail = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetInquiryDetailInput): Promise<GetInquiryDetailOutput> => {
    let inquiry = await prisma.contactinquiry.findUnique({
      where: { id: input.inquiry_id },
    })

    if (!inquiry) {
      throw new Error('Contact inquiry not found.')
    }

    // Domain Rule: Opening an inquiry detail sets status to READ automatically
    if (inquiry.status === 'UNREAD') {
      inquiry = await prisma.contactinquiry.update({
        where: { id: input.inquiry_id },
        data: { status: 'READ' },
      })
    }

    return {
      detail: {
        inquiry_id: inquiry.id,
        inquiry_name: inquiry.name,
        inquiry_email: inquiry.email,
        inquiry_phone: inquiry.phone,
        inquiry_subject: inquiry.subject,
        inquiry_message: inquiry.message,
        inquiry_status: inquiry.status as InquiryStatus,
        inquiry_createdAt: inquiry.createdAt.toISOString(),
      },
    }
  })
)

/**
 * Manually toggle the status of an inquiry between UNREAD and READ
 */
export const updateInquiryStatus = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateInquiryStatusInput): Promise<UpdateInquiryStatusOutput> => {
    const existing = await prisma.contactinquiry.findUnique({
      where: { id: input.inquiry_id },
    })

    if (!existing) {
      throw new Error('Contact inquiry not found.')
    }

    await prisma.contactinquiry.update({
      where: { id: input.inquiry_id },
      data: { status: input.inquiry_status },
    })

    return { success: true }
  })
)

/**
 * Permanently delete a contact inquiry
 */
export const deleteInquiry = requireRole([UserRole.ADMIN])(
  withResult(async (input: DeleteInquiryInput): Promise<DeleteInquiryOutput> => {
    const existing = await prisma.contactinquiry.findUnique({
      where: { id: input.inquiry_id },
    })

    if (!existing) {
      throw new Error('Contact inquiry not found.')
    }

    await prisma.contactinquiry.delete({
      where: { id: input.inquiry_id },
    })

    return { success: true }
  })
)
