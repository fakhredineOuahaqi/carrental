'use client'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { Faq, Contact } from '@/frontend/route-params'
import type { FaqCategory, FaqItem } from '@/frontend/actions/Faq'
import { getFaqList } from '@/frontend/actions/Faq'

// ===== Enums Mapping =====
const CATEGORY_LABELS: Record<FaqCategory, string> = {
  BOOKING: 'Booking',
  DOCUMENTS: 'Required Documents',
  PAYMENT: 'Payment & Deposits',
  INSURANCE: 'Insurance Coverage',
  AIRPORT_PICKUP: 'Airport Pickup',
}

const ALL_CATEGORIES: FaqCategory[] = [
  'BOOKING',
  'DOCUMENTS',
  'PAYMENT',
  'INSURANCE',
  'AIRPORT_PICKUP',
]

const ALL_QUESTIONS_LABEL = 'All Questions'
const DEFAULT_CTA_SUBJECT = 'General Inquiry'

export interface FaqState {
  /** 加载状态 */
  loading: boolean
  /** FAQ 列表数据 */
  faqList: FaqItem[]
  /** 当前选中的分类，null 表示 "All Questions" */
  currentCategory: FaqCategory | null
  /** 分类对应的显示文本映射 */
  categoryLabels: Record<FaqCategory, string>
  /** 所有分类枚举数组 */
  allCategories: FaqCategory[]
  /** "所有问题" 的多语言文本 */
  allQuestionsLabel: string
}

export interface FaqHandlers {
  /** 点击分类切换 */
  handleCategoryClick: (category: FaqCategory | null) => void
  /** 点击联系客服 */
  handleContactConcierge: () => void
}

export const useFaq = (): { state: FaqState; handlers: FaqHandlers } => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { category: urlCategory } = Faq.getParams(searchParams)

  // Normalize URL parameter to match Enum exactly, or null if it's "All" or invalid
  const currentCategory = ALL_CATEGORIES.includes(urlCategory.toUpperCase() as FaqCategory)
    ? (urlCategory.toUpperCase() as FaqCategory)
    : null

  const [loading, setLoading] = useState<boolean>(true)
  const [faqList, setFaqList] = useState<FaqItem[]>([])

  useEffect(() => {
    let isMounted = true

    const fetchFaqs = async () => {
      try {
        setLoading(true)
        const payload = currentCategory ? { category: currentCategory } : {}
        const data = await getFaqList(payload)
        
        if (isMounted) {
          setFaqList(data.list)
        }
      } catch (error: any) {
        if (isMounted) {
          toast.error(error.message || 'Failed to load FAQs')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchFaqs()

    return () => {
      isMounted = false
    }
  }, [currentCategory])

  const handleCategoryClick = (category: FaqCategory | null) => {
    if (category) {
      Faq.navigateWithCategory(router, { category: category.toLowerCase() })
    } else {
      Faq.navigateToDefault(router)
    }
  }

  const handleContactConcierge = () => {
    const subject = currentCategory ? CATEGORY_LABELS[currentCategory] : DEFAULT_CTA_SUBJECT
    Contact.navigateWithSubject(router, { subject })
  }

  return {
    state: {
      loading,
      faqList,
      currentCategory,
      categoryLabels: CATEGORY_LABELS,
      allCategories: ALL_CATEGORIES,
      allQuestionsLabel: ALL_QUESTIONS_LABEL,
    },
    handlers: {
      handleCategoryClick,
      handleContactConcierge,
    },
  }
}
