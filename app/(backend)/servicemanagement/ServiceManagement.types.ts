'use server'

// ===== Enums =====
/** 状态：激活(ACTIVE) | 停用(INACTIVE) */
export type ServiceStatus = 'ACTIVE' | 'INACTIVE'

// ===== Data Structures =====
export interface ServiceBenefitsJson {
  items?: string[];
}

export interface ServiceItem {
  service_id: string;                      // data-from: service-id
  service_title: string;                   // data-from: service-title
  service_slug: string;                    // data-from: service-slug
  service_description: string;             // data-from: service-description
  service_iconUrl: string | null;          // data-from: service-iconUrl
  service_imageUrl: string | null;         // data-from: service-imageUrl
  service_benefitsJson: ServiceBenefitsJson | null; // data-from: service-benefitsJson
  service_displayOrder: number;            // data-from: service-displayOrder
  service_status: ServiceStatus;           // data-from: service-status
  service_createdAt: string;               // data-from: service-createdAt
  service_updatedAt: string;               // data-from: service-updatedAt
}

// ===== Input / Output =====
export interface GetServiceListInput {
  keyword?: string;
  status?: ServiceStatus;
  page: number;
  pageSize: number;
}

export interface GetServiceListOutput {
  list: ServiceItem[];
  total: number;
}

export interface GetServiceDetailInput {
  service_id: string;
}

export interface GetServiceDetailOutput {
  service: ServiceItem;
}

export interface CreateServiceInput {
  service_title: string;
  service_slug: string;
  service_description: string;
  service_iconUrl?: string | null;
  service_imageUrl?: string | null;
  service_benefitsJson?: ServiceBenefitsJson | null;
  service_displayOrder: number;
  service_status: ServiceStatus;
}

export interface CreateServiceOutput {
  service_id: string;
}

export interface UpdateServiceInput {
  service_id: string;
  service_title: string;
  service_slug: string;
  service_description: string;
  service_iconUrl?: string | null;
  service_imageUrl?: string | null;
  service_benefitsJson?: ServiceBenefitsJson | null;
  service_displayOrder: number;
  service_status: ServiceStatus;
}

export interface UpdateServiceOutput {
  success: boolean;
}

export interface DeleteServiceInput {
  service_id: string;
}

export interface DeleteServiceOutput {
  success: boolean;
}

export interface DuplicateServiceInput {
  service_id: string;
}

export interface DuplicateServiceOutput {
  service_id: string;
}

export interface GenerateServiceSlugInput {
  service_title: string;
}

export interface GenerateServiceSlugOutput {
  service_slug: string;
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Helper Functions =====
function mapRecordToItem(record: any): ServiceItem {
  return {
    service_id: record.id,
    service_title: record.title,
    service_slug: record.slug,
    service_description: record.description,
    service_iconUrl: record.iconUrl,
    service_imageUrl: record.imageUrl,
    service_benefitsJson: record.benefitsJson as ServiceBenefitsJson | null,
    service_displayOrder: record.displayOrder,
    service_status: record.status as ServiceStatus,
    service_createdAt: record.createdAt.toISOString(),
    service_updatedAt: record.updatedAt.toISOString(),
  }
}

// ===== Actions =====
export const getServiceList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetServiceListInput): Promise<GetServiceListOutput> => {
    const page = input.page > 0 ? input.page : 1;
    const pageSize = input.pageSize > 0 ? input.pageSize : 20;

    const whereCondition: any = {};

    if (input.keyword && input.keyword.trim() !== '') {
      whereCondition.title = {
        contains: input.keyword.trim()
      };
    }

    if (input.status) {
      whereCondition.status = input.status;
    }

    const [total, records] = await prisma.$transaction([
      prisma.service.count({ where: whereCondition }),
      prisma.service.findMany({
        where: whereCondition,
        orderBy: [
          { displayOrder: 'asc' },
          { createdAt: 'asc' }
        ],
        skip: (page - 1) * pageSize,
        take: pageSize
      })
    ]);

    return {
      total,
      list: records.map(mapRecordToItem)
    };
  })
);

export const getServiceDetail = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetServiceDetailInput): Promise<GetServiceDetailOutput> => {
    const record = await prisma.service.findUnique({
      where: { id: input.service_id }
    });

    if (!record) {
      throw new Error('Service not found.');
    }

    return {
      service: mapRecordToItem(record)
    };
  })
);

export const createService = requireRole([UserRole.ADMIN])(
  withResult(async (input: CreateServiceInput): Promise<CreateServiceOutput> => {
    // Check Slug Uniqueness
    const existingSlug = await prisma.service.findUnique({
      where: { slug: input.service_slug }
    });

    if (existingSlug) {
      throw new Error('The slug is already in use. Please choose a different one.');
    }

    const newService = await prisma.service.create({
      data: {
        title: input.service_title.trim(),
        slug: input.service_slug.trim().toLowerCase(),
        description: input.service_description.trim(),
        iconUrl: input.service_iconUrl || null,
        imageUrl: input.service_imageUrl || null,
        benefitsJson: input.service_benefitsJson ? JSON.parse(JSON.stringify(input.service_benefitsJson)) : null,
        displayOrder: input.service_displayOrder,
        status: input.service_status
      }
    });

    return {
      service_id: newService.id
    };
  })
);

export const updateService = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateServiceInput): Promise<UpdateServiceOutput> => {
    // Check if service exists
    const existingService = await prisma.service.findUnique({
      where: { id: input.service_id }
    });

    if (!existingService) {
      throw new Error('Service not found.');
    }

    // Check Slug Uniqueness (excluding self)
    const existingSlug = await prisma.service.findFirst({
      where: {
        slug: input.service_slug.trim().toLowerCase(),
        id: { not: input.service_id }
      }
    });

    if (existingSlug) {
      throw new Error('The slug is already in use by another service.');
    }

    await prisma.service.update({
      where: { id: input.service_id },
      data: {
        title: input.service_title.trim(),
        slug: input.service_slug.trim().toLowerCase(),
        description: input.service_description.trim(),
        iconUrl: input.service_iconUrl !== undefined ? input.service_iconUrl : existingService.iconUrl,
        imageUrl: input.service_imageUrl !== undefined ? input.service_imageUrl : existingService.imageUrl,
        benefitsJson: input.service_benefitsJson !== undefined ? (input.service_benefitsJson ? JSON.parse(JSON.stringify(input.service_benefitsJson)) : null) : existingService.benefitsJson,
        displayOrder: input.service_displayOrder,
        status: input.service_status
      }
    });

    return {
      success: true
    };
  })
);

export const deleteService = requireRole([UserRole.ADMIN])(
  withResult(async (input: DeleteServiceInput): Promise<DeleteServiceOutput> => {
    const existingService = await prisma.service.findUnique({
      where: { id: input.service_id }
    });

    if (!existingService) {
      throw new Error('Service not found.');
    }

    // Content entity with physical delete allowed per domain constraints
    await prisma.service.delete({
      where: { id: input.service_id }
    });

    return {
      success: true
    };
  })
);

export const duplicateService = requireRole([UserRole.ADMIN])(
  withResult(async (input: DuplicateServiceInput): Promise<DuplicateServiceOutput> => {
    const sourceService = await prisma.service.findUnique({
      where: { id: input.service_id }
    });

    if (!sourceService) {
      throw new Error('Source service to duplicate not found.');
    }

    const newTitle = `${sourceService.title} Copy`.substring(0, 120);
    let baseSlug = `${sourceService.slug}-copy`.substring(0, 130);
    
    // Ensure slug unique for duplicate
    let newSlug = baseSlug;
    let suffix = 1;
    while (await prisma.service.findUnique({ where: { slug: newSlug } })) {
      newSlug = `${baseSlug}-${suffix}`;
      suffix++;
    }

    const newService = await prisma.service.create({
      data: {
        title: newTitle,
        slug: newSlug,
        description: sourceService.description,
        iconUrl: sourceService.iconUrl,
        imageUrl: sourceService.imageUrl,
        benefitsJson: sourceService.benefitsJson ? JSON.parse(JSON.stringify(sourceService.benefitsJson)) : null,
        displayOrder: sourceService.displayOrder, // Duplicates to same display order group
        status: 'INACTIVE' // Safest status for an auto-duplicated record
      }
    });

    return {
      service_id: newService.id
    };
  })
);

export const generateServiceSlug = requireRole([UserRole.ADMIN])(
  withResult(async (input: GenerateServiceSlugInput): Promise<GenerateServiceSlugOutput> => {
    let baseSlug = input.service_title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .substring(0, 130);
      
    if (!baseSlug) {
      baseSlug = 'service';
    }

    let slug = baseSlug;
    let counter = 1;
    
    while (true) {
      const existing = await prisma.service.findUnique({ where: { slug } });
      if (!existing) {
        break;
      }
      slug = `${baseSlug}-${counter}`.substring(0, 140); 
      counter++;
    }

    return {
      service_slug: slug
    };
  })
);
