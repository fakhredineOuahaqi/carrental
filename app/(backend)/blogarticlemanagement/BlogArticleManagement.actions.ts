'use server'

// ===== Enums =====
/** 状态：草稿(DRAFT) | 已发布(PUBLISHED) */
export type ArticleStatus = 'DRAFT' | 'PUBLISHED'

/** 分类：驾驶指南(DRIVING_GUIDE) | 机场租车(AIRPORT_RENTAL) | 公路旅行(ROAD_TRIP) | 旅行提示(TRAVEL_TIPS) | 商旅(BUSINESS_TRAVEL) */
export type ArticleCategory =
  | 'DRIVING_GUIDE'
  | 'AIRPORT_RENTAL'
  | 'ROAD_TRIP'
  | 'TRAVEL_TIPS'
  | 'BUSINESS_TRAVEL'

// ===== Data Structures =====

export interface ArticleContentBlock {
  type?: 'heading' | 'paragraph' | 'list' | string
  level?: number
  text?: string
  style?: 'bullet' | 'number' | string
  items?: string[]
}

export interface ArticleContentJson {
  blocks?: ArticleContentBlock[]
}

export interface ArticleTagsJson {
  items?: string[]
}

export interface ArticleItem {
  article_id: string // data-from: article-id
  article_title: string // data-from: article-title
  article_slug: string // data-from: article-slug
  article_featuredImageUrl: string // data-from: article-featuredImageUrl
  article_category: ArticleCategory // data-from: article-category
  article_estimatedReadTime: number // data-from: article-estimatedReadTime
  article_status: ArticleStatus // data-from: article-status
  article_publishDate: string | null // data-from: article-publishDate
  article_createdAt: string // data-from: article-createdAt
  article_updatedAt: string // data-from: article-updatedAt
}

export interface ArticleDetail extends ArticleItem {
  article_excerpt: string // data-from: article-excerpt
  article_contentJson: ArticleContentJson // data-from: article-contentJson
  article_tagsJson: ArticleTagsJson | null // data-from: article-tagsJson
}

// ===== Input / Output =====

export interface GetArticleStatsOutput {
  stats_total: number // aggregated
  stats_published: number // aggregated
  stats_drafts: number // aggregated
}

export interface GetArticleListInput {
  filter_keyword?: string
  filter_category?: ArticleCategory
  filter_status?: ArticleStatus
  page_current: number
  page_size: number
}

export interface GetArticleListOutput {
  list: ArticleItem[]
  pagination_total: number
}

export interface GetArticleDetailInput {
  article_id: string
}

export interface GetArticleDetailOutput {
  article: ArticleDetail
}

export interface CreateArticleInput {
  article_title: string
  article_slug: string
  article_featuredImageUrl: string
  article_category: ArticleCategory
  article_excerpt: string
  article_contentJson: ArticleContentJson
  article_tagsJson: ArticleTagsJson | null
  article_estimatedReadTime: number
  article_publishDate: string | null
  article_status: ArticleStatus
}

export interface CreateArticleOutput {
  article_id: string
}

export interface UpdateArticleInput extends CreateArticleInput {
  article_id: string
}

export interface UpdateArticleOutput {
  success: boolean
}

export interface DeleteArticleInput {
  article_id: string
}

export interface DeleteArticleOutput {
  success: boolean
}

export interface CheckArticleSlugUniqueInput {
  article_slug: string
  article_excludeId?: string
}

export interface CheckArticleSlugUniqueOutput {
  isUnique: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole,
} from '@/backend/action_utils'

// ===== Internal Utils =====

function mapDbArticleToItem(dbArticle: any): ArticleItem {
  return {
    article_id: dbArticle.id,
    article_title: dbArticle.title,
    article_slug: dbArticle.slug,
    article_featuredImageUrl: dbArticle.featuredImageUrl,
    article_category: dbArticle.category as ArticleCategory,
    article_estimatedReadTime: dbArticle.estimatedReadTime,
    article_status: dbArticle.status as ArticleStatus,
    article_publishDate: dbArticle.publishDate
      ? dbArticle.publishDate.toISOString()
      : null,
    article_createdAt: dbArticle.createdAt.toISOString(),
    article_updatedAt: dbArticle.updatedAt.toISOString(),
  }
}

// ===== Actions =====

export const getArticleStats = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<GetArticleStatsOutput> => {
    const total = await prisma.article.count()
    const published = await prisma.article.count({
      where: { status: 'PUBLISHED' },
    })

    return {
      stats_total: total,
      stats_published: published,
      stats_drafts: total - published,
    }
  })
)

export const getArticleList = requireRole([UserRole.ADMIN])(
  withResult(
    async (input: GetArticleListInput): Promise<GetArticleListOutput> => {
      const page = input.page_current && input.page_current > 0 ? input.page_current : 1
      const size = input.page_size && input.page_size > 0 ? input.page_size : 20
      const skip = (page - 1) * size

      const whereClause: any = {}

      if (input.filter_keyword) {
        whereClause.OR = [
          { title: { contains: input.filter_keyword } },
          { slug: { contains: input.filter_keyword } },
        ]
      }
      if (input.filter_category) {
        whereClause.category = input.filter_category
      }
      if (input.filter_status) {
        whereClause.status = input.filter_status
      }

      const [totalCount, dbArticles] = await prisma.$transaction([
        prisma.article.count({ where: whereClause }),
        prisma.article.findMany({
          where: whereClause,
          skip,
          take: size,
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            title: true,
            slug: true,
            featuredImageUrl: true,
            category: true,
            estimatedReadTime: true,
            status: true,
            publishDate: true,
            createdAt: true,
            updatedAt: true,
          },
        }),
      ])

      return {
        list: dbArticles.map(mapDbArticleToItem),
        pagination_total: totalCount,
      }
    }
  )
)

export const getArticleDetail = requireRole([UserRole.ADMIN])(
  withResult(
    async (input: GetArticleDetailInput): Promise<GetArticleDetailOutput> => {
      const dbArticle = await prisma.article.findUnique({
        where: { id: input.article_id },
      })

      if (!dbArticle) {
        throw new Error('The article was not found.')
      }

      return {
        article: {
          ...mapDbArticleToItem(dbArticle),
          article_excerpt: dbArticle.excerpt,
          article_contentJson: dbArticle.contentJson as unknown as ArticleContentJson,
          article_tagsJson: dbArticle.tagsJson
            ? (dbArticle.tagsJson as unknown as ArticleTagsJson)
            : null,
        },
      }
    }
  )
)

export const checkArticleSlugUnique = requireRole([UserRole.ADMIN])(
  withResult(
    async (
      input: CheckArticleSlugUniqueInput
    ): Promise<CheckArticleSlugUniqueOutput> => {
      const rawSlug = input.article_slug.trim().toLowerCase()
      if (!rawSlug) {
        return { isUnique: false }
      }
      
      const existing = await prisma.article.findUnique({
        where: { slug: rawSlug },
        select: { id: true },
      })

      const isUnique = !existing || existing.id === input.article_excludeId
      return { isUnique }
    }
  )
)

export const createArticle = requireRole([UserRole.ADMIN])(
  withResult(
    async (input: CreateArticleInput): Promise<CreateArticleOutput> => {
      const slugVal = input.article_slug.trim().toLowerCase()

      const slugExists = await prisma.article.findUnique({ where: { slug: slugVal } })
      if (slugExists) {
        throw new Error('The article slug already exists. Please choose a different one.')
      }

      if (input.article_status === 'PUBLISHED' && !input.article_publishDate) {
        throw new Error('Publish date is required when publishing an article.')
      }

      const createdArticle = await prisma.article.create({
        data: {
          title: input.article_title.trim(),
          slug: slugVal,
          featuredImageUrl: input.article_featuredImageUrl,
          category: input.article_category,
          excerpt: input.article_excerpt,
          contentJson: input.article_contentJson as any,
          tagsJson: input.article_tagsJson ? (input.article_tagsJson as any) : undefined,
          estimatedReadTime: input.article_estimatedReadTime,
          publishDate: input.article_publishDate ? new Date(input.article_publishDate) : null,
          status: input.article_status,
        },
      })

      return { article_id: createdArticle.id }
    }
  )
)

export const updateArticle = requireRole([UserRole.ADMIN])(
  withResult(
    async (input: UpdateArticleInput): Promise<UpdateArticleOutput> => {
      const slugVal = input.article_slug.trim().toLowerCase()

      const targetArticle = await prisma.article.findUnique({
        where: { id: input.article_id },
      })
      if (!targetArticle) {
        throw new Error('The article was not found.')
      }

      const slugConflict = await prisma.article.findFirst({
        where: {
          slug: slugVal,
          id: { not: input.article_id },
        },
      })
      if (slugConflict) {
        throw new Error('The article slug already exists. Please choose a different one.')
      }

      const targetPublishDate = input.article_publishDate || (targetArticle.publishDate ? targetArticle.publishDate.toISOString() : null)
      if (input.article_status === 'PUBLISHED' && !targetPublishDate) {
        throw new Error('Publish date is required when publishing an article.')
      }

      await prisma.article.update({
        where: { id: input.article_id },
        data: {
          title: input.article_title.trim(),
          slug: slugVal,
          featuredImageUrl: input.article_featuredImageUrl,
          category: input.article_category,
          excerpt: input.article_excerpt,
          contentJson: input.article_contentJson as any,
          tagsJson: input.article_tagsJson ? (input.article_tagsJson as any) : null,
          estimatedReadTime: input.article_estimatedReadTime,
          publishDate: targetPublishDate ? new Date(targetPublishDate) : null,
          status: input.article_status,
        },
      })

      return { success: true }
    }
  )
)

export const deleteArticle = requireRole([UserRole.ADMIN])(
  withResult(
    async (input: DeleteArticleInput): Promise<DeleteArticleOutput> => {
      const article = await prisma.article.findUnique({
        where: { id: input.article_id },
      })
      if (!article) {
        throw new Error('The article was not found.')
      }

      await prisma.article.delete({
        where: { id: input.article_id },
      })

      return { success: true }
    }
  )
)
