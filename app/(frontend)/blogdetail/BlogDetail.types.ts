'use server'

// ===== Enums =====
/** Article Status: Draft(DRAFT) | Published(PUBLISHED) */
export type ArticleStatus = 'DRAFT' | 'PUBLISHED'

/** Article Category: Driving Guide | Airport Rental | Road Trip | Travel Tips | Business Travel */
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
  style?: string
  items?: string[]
}

export interface ArticleContentJson {
  blocks?: ArticleContentBlock[]
}

export interface ArticleTagsJson {
  items?: string[]
}

export interface ArticleDetail {
  id: string                            // data-from: article-id
  title: string                         // data-from: article-title
  slug: string                          // data-from: article-slug
  featuredImageUrl: string              // data-from: article-featuredImageUrl
  category: ArticleCategory             // data-from: article-category
  excerpt: string                       // data-from: article-excerpt
  contentJson: ArticleContentJson       // data-from: article-contentJson
  tagsJson: ArticleTagsJson | null      // data-from: article-tagsJson
  estimatedReadTime: number             // data-from: article-estimatedReadTime
  publishDate: string | null            // data-from: article-publishDate
  createdAt: string                     // data-from: article-createdAt
  updatedAt: string                     // data-from: article-updatedAt
}

export interface RelatedArticleItem {
  id: string                            // data-from: article-id
  title: string                         // data-from: article-title
  slug: string                          // data-from: article-slug
  featuredImageUrl: string              // data-from: article-featuredImageUrl
  category: ArticleCategory             // data-from: article-category
  publishDate: string | null            // data-from: article-publishDate
  estimatedReadTime: number             // data-from: article-estimatedReadTime
}

// ===== Input / Output =====

export interface GetArticleDetailInput {
  slug: string
}

export interface GetArticleDetailOutput {
  article: ArticleDetail
}

export interface GetRelatedArticlesInput {
  currentSlug: string
  take?: number
}

export interface GetRelatedArticlesOutput {
  list: RelatedArticleItem[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import { withResult } from '@/frontend/action_utils'

// ===== Actions =====

/**
 * Get detailed information of a published article by its slug
 * Open for GUEST and CUSTOMER (No auth required)
 */
export const getArticleDetail = withResult(
  async (input: GetArticleDetailInput): Promise<GetArticleDetailOutput> => {
    if (!input.slug) {
      throw new Error('Article slug is required.')
    }

    const article = await prisma.article.findFirst({
      where: {
        slug: input.slug,
        status: 'PUBLISHED', // Only published articles are visible on the frontend
      },
    })

    if (!article) {
      throw new Error('Article not found or not published yet.')
    }

    return {
      article: {
        id: article.id,
        title: article.title,
        slug: article.slug,
        featuredImageUrl: article.featuredImageUrl,
        category: article.category as ArticleCategory,
        excerpt: article.excerpt,
        contentJson: article.contentJson as ArticleContentJson,
        tagsJson: article.tagsJson as ArticleTagsJson | null,
        estimatedReadTime: article.estimatedReadTime,
        publishDate: article.publishDate ? article.publishDate.toISOString() : null,
        createdAt: article.createdAt.toISOString(),
        updatedAt: article.updatedAt.toISOString(),
      },
    }
  }
)

/**
 * Get related published articles to populate the "Continue Exploring" section
 * Excludes the current article and prefers recent ones
 */
export const getRelatedArticles = withResult(
  async (input: GetRelatedArticlesInput): Promise<GetRelatedArticlesOutput> => {
    const take = input.take || 3

    const articles = await prisma.article.findMany({
      where: {
        status: 'PUBLISHED',
        slug: {
          not: input.currentSlug, // Exclude the current article being read
        },
      },
      orderBy: {
        publishDate: 'desc', // Display the most recently published articles
      },
      take,
      select: {
        id: true,
        title: true,
        slug: true,
        featuredImageUrl: true,
        category: true,
        publishDate: true,
        estimatedReadTime: true,
      },
    })

    const list: RelatedArticleItem[] = articles.map((a) => ({
      id: a.id,
      title: a.title,
      slug: a.slug,
      featuredImageUrl: a.featuredImageUrl,
      category: a.category as ArticleCategory,
      publishDate: a.publishDate ? a.publishDate.toISOString() : null,
      estimatedReadTime: a.estimatedReadTime,
    }))

    return { list }
  }
)
