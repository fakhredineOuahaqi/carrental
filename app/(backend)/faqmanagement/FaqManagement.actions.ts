'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** Status: Active(ACTIVE) | Inactive(INACTIVE) */
export type FaqStatus = 'ACTIVE' | 'INACTIVE'

/** Category: Booking(BOOKING) | Documents(DOCUMENTS) | Payment(PAYMENT) | Insurance(INSURANCE) | Airport Pickup(AIRPORT_PICKUP) */
export type FaqCategory = 'BOOKING' | 'DOCUMENTS' | 'PAYMENT' | 'INSURANCE' | 'AIRPORT_PICKUP'

// ===== Data Structures =====

export interface FaqItem {
  faq_id: string             // data-from: faq-id
  faq_question: string       // data-from: faq-question
  faq_answer: string         // data-from: faq-answer
  faq_category: FaqCategory  // data-from: faq-category
  faq_displayOrder: number   // data-from: faq-displayOrder
  faq_status: FaqStatus      // data-from: faq-status
  faq_createdAt: string      // data-from: faq-createdAt
  faq_updatedAt: string      // data-from: faq-updatedAt
}

// ===== Input / Output =====

export interface GetFaqListInput {
  keyword?: string
  category?: string
  status?: string
  page: number
  page_size: number
}

export interface GetFaqListOutput {
  list: FaqItem[]
  total: number
}

export interface CreateFaqInput {
  faq_question: string
  faq_answer: string
  faq_category: string
  faq_displayOrder: number
  faq_status: string
}

export interface CreateFaqOutput {
  faq_id: string
}

export interface UpdateFaqInput {
  faq_id: string
  faq_question: string
  faq_answer: string
  faq_category: string
  faq_displayOrder: number
  faq_status: string
}

export interface UpdateFaqOutput {
  success: boolean
}

export interface DeleteFaqInput {
  faq_id: string
}

export interface DeleteFaqOutput {
  success: boolean
}

export interface UpdateFaqOrdersInput {
  items: {
    faq_id: string
    faq_displayOrder: number
  }[]
}

export interface UpdateFaqOrdersOutput {
  success: boolean
}


// ===== Actions =====

/**
 * Get FAQ List with pagination, filters, and search
 */
export const getFaqList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetFaqListInput): Promise<GetFaqListOutput> => {
    const { keyword, category, status, page = 1, page_size = 20 } = input
    const skip = Math.max(0, (page - 1) * page_size)
    const take = page_size > 0 ? page_size : 20

    const whereClause: any = {}

    if (keyword && keyword.trim() !== '') {
      whereClause.OR = [
        { question: { contains: keyword } },
        { answer: { contains: keyword } }
      ]
    }

    if (category && category.trim() !== '') {
      whereClause.category = category.toUpperCase()
    }

    if (status && status.trim() !== '') {
      whereClause.status = status.toUpperCase()
    }

    const [total, faqs] = await Promise.all([
      prisma.faq.count({ where: whereClause }),
      prisma.faq.findMany({
        where: whereClause,
        orderBy: [
          { displayOrder: 'asc' },
          { createdAt: 'asc' }
        ],
        skip,
        take,
      })
    ])

    const list: FaqItem[] = faqs.map(faq => ({
      faq_id: faq.id,
      faq_question: faq.question,
      faq_answer: faq.answer,
      faq_category: faq.category as FaqCategory,
      faq_displayOrder: faq.displayOrder,
      faq_status: faq.status as FaqStatus,
      faq_createdAt: faq.createdAt.toISOString(),
      faq_updatedAt: faq.updatedAt.toISOString(),
    }))

    return {
      list,
      total,
    }
  })
)

/**
 * Create a new FAQ
 */
export const createFaq = requireRole([UserRole.ADMIN])(
  withResult(async (input: CreateFaqInput): Promise<CreateFaqOutput> => {
    if (!input.faq_question || !input.faq_answer || !input.faq_category || !input.faq_status) {
      throw new Error('Please fill in all required fields.')
    }

    const newFaq = await prisma.faq.create({
      data: {
        question: input.faq_question,
        answer: input.faq_answer,
        category: input.faq_category.toUpperCase() as any,
        displayOrder: input.faq_displayOrder ?? 0,
        status: input.faq_status.toUpperCase() as any,
      }
    })

    return { faq_id: newFaq.id }
  })
)

/**
 * Update an existing FAQ
 */
export const updateFaq = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateFaqInput): Promise<UpdateFaqOutput> => {
    if (!input.faq_id) {
      throw new Error('FAQ ID is required for update.')
    }

    const existingFaq = await prisma.faq.findUnique({
      where: { id: input.faq_id }
    })

    if (!existingFaq) {
      throw new Error('FAQ not found.')
    }

    await prisma.faq.update({
      where: { id: input.faq_id },
      data: {
        question: input.faq_question,
        answer: input.faq_answer,
        category: input.faq_category.toUpperCase() as any,
        displayOrder: input.faq_displayOrder,
        status: input.faq_status.toUpperCase() as any,
      }
    })

    return { success: true }
  })
)

/**
 * Delete an FAQ
 */
export const deleteFaq = requireRole([UserRole.ADMIN])(
  withResult(async (input: DeleteFaqInput): Promise<DeleteFaqOutput> => {
    if (!input.faq_id) {
      throw new Error('FAQ ID is required for deletion.')
    }

    const existingFaq = await prisma.faq.findUnique({
      where: { id: input.faq_id }
    })

    if (!existingFaq) {
      throw new Error('FAQ not found.')
    }

    await prisma.faq.delete({
      where: { id: input.faq_id }
    })

    return { success: true }
  })
)

/**
 * Bulk update FAQ display orders (for drag-and-drop reordering)
 */
export const updateFaqOrders = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateFaqOrdersInput): Promise<UpdateFaqOrdersOutput> => {
    if (!input.items || input.items.length === 0) {
      return { success: true }
    }

    // Execute multiple updates in a transaction
    await prisma.$transaction(
      input.items.map((item) =>
        prisma.faq.update({
          where: { id: item.faq_id },
          data: { displayOrder: item.faq_displayOrder }
        })
      )
    )

    return { success: true }
  })
)
