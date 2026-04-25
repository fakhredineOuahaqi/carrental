'use server'

// ===== Enums =====

/** 文章分类：驾驶指南(DRIVING_GUIDE) | 机场租车(AIRPORT_RENTAL) | 公路旅行(ROAD_TRIP) | 旅行提示(TRAVEL_TIPS) | 商务出行(BUSINESS_TRAVEL) */
export type ArticleCategory =
  | 'DRIVING_GUIDE'
  | 'AIRPORT_RENTAL'
  | 'ROAD_TRIP'
  | 'TRAVEL_TIPS'
  | 'BUSINESS_TRAVEL'

// ===== Data Structures =====

export interface ArticleTags {
  items?: string[]
}

export interface BlogArticleItem {
  article_id: string               // data-from: article-id
  article_title: string            // data-from: article-title
  article_slug: string             // data-from: article-slug
  article_featuredImageUrl: string // data-from: article-featuredImageUrl
  article_category: ArticleCategory // data-from: article-category
  article_excerpt: string          // data-from: article-excerpt
  article_tagsJson: ArticleTags | null // data-from: article-tagsJson
  article_estimatedReadTime: number // data-from: article-estimatedReadTime
  article_publishDate: string | null // data-from: article-publishDate | 格式化为 YYYY-MM-DD 避免时区偏移
}

// ===== Input / Output =====

export interface GetFeaturedArticleInput {
  category?: ArticleCategory
}

export interface GetFeaturedArticleOutput {
  article: BlogArticleItem | null
}

export interface GetArticleListInput {
  category?: ArticleCategory
  page?: number
  page_size?: number
  exclude_article_id?: string
}

export interface GetArticleListOutput {
  list: BlogArticleItem[]
  total: number
}

export interface SubscribeNewsletterInput {
  email: string
}

export interface SubscribeNewsletterOutput {
  success: boolean
}

// ===== Imports =====

import prisma from '@/tools/prisma'
import {
  withResult
} from '@/frontend/action_utils'

// ===== Helper Functions =====

/**
 * 将数据库文章记录格式化为前端数据结构
 */
function formatArticleRecord(record: any): BlogArticleItem {
  let formattedPublishDate: string | null = null
  
  // 提取日期部分 (YYYY-MM-DD) 以防止纯日期在前后端序列化时产生时区偏移
  if (record.publishDate) {
    const d = record.publishDate as Date
    const year = d.getUTCFullYear()
    const month = String(d.getUTCMonth() + 1).padStart(2, '0')
    const day = String(d.getUTCDate()).padStart(2, '0')
    formattedPublishDate = `${year}-${month}-${day}`
  }

  return {
    article_id: record.id,
    article_title: record.title,
    article_slug: record.slug,
    article_featuredImageUrl: record.featuredImageUrl,
    article_category: record.category as ArticleCategory,
    article_excerpt: record.excerpt,
    article_tagsJson: record.tagsJson as ArticleTags | null,
    article_estimatedReadTime: record.estimatedReadTime,
    article_publishDate: formattedPublishDate
  }
}

// ===== Actions =====

/**
 * 获取最新发布的精选文章（不受分页影响，可受分类过滤）
 */
export const getFeaturedArticle = withResult(
  async (input: GetFeaturedArticleInput): Promise<GetFeaturedArticleOutput> => {
    const whereClause: any = {
      status: 'PUBLISHED'
    }

    if (input.category) {
      whereClause.category = input.category
    }

    const featuredRecord = await prisma.article.findFirst({
      where: whereClause,
      orderBy: {
        publishDate: 'desc'
      }
    })

    return {
      article: featuredRecord ? formatArticleRecord(featuredRecord) : null
    }
  }
)

/**
 * 获取文章列表（分页展示，可排斥精选文章ID避免重复）
 */
export const getArticleList = withResult(
  async (input: GetArticleListInput): Promise<GetArticleListOutput> => {
    const { category, page = 1, page_size = 6, exclude_article_id } = input
    const skip = (Math.max(1, page) - 1) * Math.max(1, page_size)
    const take = Math.max(1, page_size)

    const whereClause: any = {
      status: 'PUBLISHED'
    }

    if (category) {
      whereClause.category = category
    }

    if (exclude_article_id) {
      whereClause.id = {
        not: exclude_article_id
      }
    }

    const [total, records] = await Promise.all([
      prisma.article.count({
        where: whereClause
      }),
      prisma.article.findMany({
        where: whereClause,
        orderBy: {
          publishDate: 'desc'
        },
        skip,
        take
      })
    ])

    return {
      list: records.map(formatArticleRecord),
      total
    }
  }
)

/**
 * 订阅 Newsletter
 * 备注：因当前 Schema 暂未提供 Newsletter 相关表结构，此处提供行为包装，
 * 满足前端 UI 完整闭环，后续可直接在此对接 DB 存储或第三方邮件服务。
 */
export const subscribeNewsletter = withResult(
  async (input: SubscribeNewsletterInput): Promise<SubscribeNewsletterOutput> => {
    if (!input.email || !input.email.includes('@')) {
      throw new Error('Please enter a valid email address.')
    }
    
    // TODO: Connect to explicit Newsletter table or Mail provider once configured in Schema
    return {
      success: true
    }
  }
)
