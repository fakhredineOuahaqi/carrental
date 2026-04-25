'use server'

// ===== Enums =====
/** FAQ 状态：激活(ACTIVE) | 停用(INACTIVE) */
export type FaqStatus = 'ACTIVE' | 'INACTIVE'

/** FAQ 分类：预订(BOOKING) | 文件(DOCUMENTS) | 支付(PAYMENT) | 保险(INSURANCE) | 机场接送(AIRPORT_PICKUP) */
export type FaqCategory = 'BOOKING' | 'DOCUMENTS' | 'PAYMENT' | 'INSURANCE' | 'AIRPORT_PICKUP'

// ===== Data Structures =====
export interface FaqItem {
  faq_id: string            // data-from: faq-id
  faq_question: string      // data-from: faq-question
  faq_answer: string        // data-from: faq-answer
  faq_category: FaqCategory // data-from: faq-category
}

// ===== Input / Output =====
export interface GetFaqListInput {
  category?: string
}

export interface GetFaqListOutput {
  list: FaqItem[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import { withResult } from '@/frontend/action_utils'

// ===== Actions =====

/**
 * Get active FAQ list
 * Accessible by guests and customers.
 * Filter by category if provided, otherwise return all active FAQs.
 * Ordered by displayOrder ASC, then createdAt ASC.
 */
export const getFaqList = withResult(
  async (input: GetFaqListInput): Promise<GetFaqListOutput> => {
    const whereClause: any = {
      status: 'ACTIVE', // Only show ACTIVE records for public frontend
    }

    if (input.category) {
      // Ensure uppercase to match Prisma enum definition regardless of frontend input casing
      whereClause.category = input.category.toUpperCase()
    }

    const faqs = await prisma.faq.findMany({
      where: whereClause,
      orderBy: [
        { displayOrder: 'asc' },
        { createdAt: 'asc' }
      ]
    })

    const list: FaqItem[] = faqs.map(faq => ({
      faq_id: faq.id,
      faq_question: faq.question,
      faq_answer: faq.answer,
      faq_category: faq.category as FaqCategory
    }))

    return {
      list
    }
  }
)
