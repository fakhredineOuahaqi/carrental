'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { BlogDetail, Fleet } from '@/frontend/route-params'
import { getArticleDetail, getRelatedArticles } from '@/frontend/actions/BlogDetail'
import type { 
  ArticleDetail, 
  RelatedArticleItem
} from '@/frontend/actions/BlogDetail'

// Inner Function
function formatDateSafely(isoString: string | null): string {
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
  if (!isoString) return ''
  const datePart = isoString.split('T')[0]
  if (!datePart) return ''
  const [year, month, day] = datePart.split('-')
  if (!year || !month || !day) return ''
  const monthIdx = parseInt(month, 10) - 1
  const monthStr = MONTHS[monthIdx] || month
  const dayNum = parseInt(day, 10)
  return `${monthStr} ${dayNum}, ${year}`
}

export interface BlogDetailState {
  /** 是否正在加载数据 */
  isLoading: boolean
  /** 文章详情数据 */
  article: ArticleDetail | null
  /** 相关文章列表 */
  relatedArticles: RelatedArticleItem[]
  /** 格式化后的发布日期 */
  formattedPublishDate: string
}

export interface BlogDetailHandlers {
  /** 跳转至车辆预订页面 */
  handleBookVehicle: () => void
  /** 分享文章（复制链接） */
  handleShareArticle: () => void
  /** 点击相关文章跳转 */
  handleRelatedArticleClick: (targetSlug: string) => void
}

export const useBlogDetail = (): { state: BlogDetailState, handlers: BlogDetailHandlers } => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { slug } = BlogDetail.getParams(searchParams)

  // ===== State =====
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [article, setArticle] = useState<ArticleDetail | null>(null)
  const [relatedArticles, setRelatedArticles] = useState<RelatedArticleItem[]>([])

  // ===== Handlers =====
  const fetchData = useCallback(async (currentSlug: string) => {
    try {
      setIsLoading(true)
      const detailResult = await getArticleDetail({ slug: currentSlug })
      setArticle(detailResult.article)

      const relatedResult = await getRelatedArticles({ currentSlug, take: 3 })
      setRelatedArticles(relatedResult.list)
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to load article detail')
      setArticle(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleBookVehicle = useCallback(() => {
    Fleet.navigateToDefault(router)
  }, [router])

  const handleShareArticle = useCallback(() => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
        .then(() => toast.success('Link copied to clipboard'))
        .catch(() => toast.error('Failed to copy link'))
    }
  }, [])

  const handleRelatedArticleClick = useCallback((targetSlug: string) => {
    BlogDetail.navigateWithSlug(router, { slug: targetSlug })
  }, [router])

  // ===== Effects =====
  useEffect(() => {
    if (slug) {
      fetchData(slug)
    } else {
      setIsLoading(false)
    }
  }, [slug, fetchData])

  // ===== Computed =====
  const formattedPublishDate = useMemo(() => {
    return formatDateSafely(article?.publishDate ?? null)
  }, [article?.publishDate])

  const state: BlogDetailState = {
    isLoading,
    article,
    relatedArticles,
    formattedPublishDate,
  }

  const handlers: BlogDetailHandlers = {
    handleBookVehicle,
    handleShareArticle,
    handleRelatedArticleClick,
  }

  return { state, handlers }
}
