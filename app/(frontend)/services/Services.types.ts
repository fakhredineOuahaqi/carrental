'use server'

// ===== Enums =====
/** 状态：激活(ACTIVE) | 停用(INACTIVE) */
export type ServiceStatus = 'ACTIVE' | 'INACTIVE'

// ===== Data Structures =====
export interface ServiceBenefitsFormat {
  items?: string[]
}

export interface ServiceItem {
  service_id: string                                   // data-from: service-id
  service_title: string                                // data-from: service-title
  service_slug: string                                 // data-from: service-slug
  service_description: string                          // data-from: service-description
  service_iconUrl: string | null                       // data-from: service-iconUrl
  service_imageUrl: string | null                      // data-from: service-imageUrl
  service_benefitsJson: ServiceBenefitsFormat | null   // data-from: service-benefitsJson
  service_displayOrder: number                         // data-from: service-displayOrder
}

// ===== Input / Output =====
export interface GetActiveServiceListInput {}

export interface GetActiveServiceListOutput {
  list: ServiceItem[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  tryGetAuthContext,
  withResult
} from '@/frontend/action_utils'

// ===== Actions =====
/**
 * 获取前台展示用的已激活服务列表
 * GUEST 及 CUSTOMER 均可访问，包含所有的服务详情用于生成 Grid 列表
 */
export const getActiveServiceList = withResult(
  async (input: GetActiveServiceListInput): Promise<GetActiveServiceListOutput> => {
    // 尝试获取当前用户上下文，但并不强制抛出 401（允许 GUEST 访问）
    tryGetAuthContext()

    const services = await prisma.service.findMany({
      where: {
        status: 'ACTIVE'
      },
      orderBy: [
        { displayOrder: 'asc' },
        { createdAt: 'asc' }
      ],
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        iconUrl: true,
        imageUrl: true,
        benefitsJson: true,
        displayOrder: true
      }
    })

    const list: ServiceItem[] = services.map(s => ({
      service_id: s.id,
      service_title: s.title,
      service_slug: s.slug,
      service_description: s.description,
      service_iconUrl: s.iconUrl,
      service_imageUrl: s.imageUrl,
      service_benefitsJson: s.benefitsJson ? (s.benefitsJson as unknown as ServiceBenefitsFormat) : null,
      service_displayOrder: s.displayOrder
    }))

    return {
      list
    }
  }
)
