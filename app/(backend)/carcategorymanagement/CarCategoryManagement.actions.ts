'use server'

// ===== Enums =====
/** Sort fields for car category: Display Order | Name */
export type CarCategorySortField = 'displayOrder' | 'name'

// ===== Data Structures =====
export interface CarCategoryItem {
  carcategory_id: string              // data-from: carcategory-id
  carcategory_name: string            // data-from: carcategory-name
  carcategory_slug: string            // data-from: carcategory-slug
  carcategory_description: string | null // data-from: carcategory-description
  carcategory_imageUrl: string | null    // data-from: carcategory-imageUrl
  carcategory_displayOrder: number    // data-from: carcategory-displayOrder
  car_count: number                   // aggregated
}

// ===== Input / Output =====
export interface GetCarCategoryListInput {
  searchKeyword?: string
  sortBy?: CarCategorySortField
  page?: number
  pageSize?: number
}

export interface GetCarCategoryListOutput {
  list: CarCategoryItem[]
  total: number
}

export interface SaveCarCategoryInput {
  carcategory_id?: string
  carcategory_name: string
  carcategory_slug: string
  carcategory_description?: string | null
  carcategory_imageUrl?: string | null
  carcategory_displayOrder: number
}

export interface SaveCarCategoryOutput {
  success: boolean
  carcategory_id: string
}

export interface DeleteCarCategoryInput {
  carcategory_id: string
}

export interface DeleteCarCategoryOutput {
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
 * Get Car Categories List
 * Retrieves a paginated list of car categories, including the count of associated cars.
 */
export const getCarCategoryList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetCarCategoryListInput): Promise<GetCarCategoryListOutput> => {
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.pageSize && input.pageSize > 0 ? input.pageSize : 20
    const skip = (page - 1) * pageSize
    
    const whereCondition = input.searchKeyword 
      ? { name: { contains: input.searchKeyword } } 
      : {}

    // Define Sort logic: Default to displayOrder ASC, then createdAt ASC
    // If sorted by name, just sort by name ASC
    const orderBy = input.sortBy === 'name' 
      ? [{ name: 'asc' as const }]
      : [{ displayOrder: 'asc' as const }, { createdAt: 'asc' as const }]

    const [items, total] = await Promise.all([
      prisma.carcategory.findMany({
        where: whereCondition,
        skip,
        take: pageSize,
        orderBy,
        include: {
          _count: {
            select: { cars: true }
          }
        }
      }),
      prisma.carcategory.count({
        where: whereCondition
      })
    ])

    const list: CarCategoryItem[] = items.map((item) => ({
      carcategory_id: item.id,
      carcategory_name: item.name,
      carcategory_slug: item.slug,
      carcategory_description: item.description,
      carcategory_imageUrl: item.imageUrl,
      carcategory_displayOrder: item.displayOrder,
      car_count: item._count.cars
    }))

    return {
      list,
      total
    }
  })
)

/**
 * Save Car Category
 * Creates a new category or updates an existing one based on the presence of carcategory_id.
 * Validates uniqueness of category name and slug.
 */
export const saveCarCategory = requireRole([UserRole.ADMIN])(
  withResult(async (input: SaveCarCategoryInput): Promise<SaveCarCategoryOutput> => {
    // Validate required fields
    if (!input.carcategory_name?.trim()) {
      throw new Error('Category name is required')
    }
    if (!input.carcategory_slug?.trim()) {
      throw new Error('Category slug is required')
    }

    const nameToSave = input.carcategory_name.trim()
    const slugToSave = input.carcategory_slug.trim().toLowerCase()

    // Uniqueness checks
    const nameCheckWhere = {
      name: nameToSave,
      ...(input.carcategory_id ? { id: { not: input.carcategory_id } } : {})
    }
    const existingName = await prisma.carcategory.findFirst({ where: nameCheckWhere })
    if (existingName) {
      throw new Error('A category with this name already exists.')
    }

    const slugCheckWhere = {
      slug: slugToSave,
      ...(input.carcategory_id ? { id: { not: input.carcategory_id } } : {})
    }
    const existingSlug = await prisma.carcategory.findFirst({ where: slugCheckWhere })
    if (existingSlug) {
      throw new Error('A category with this slug already exists. Please choose a different slug.')
    }

    let savedCategoryId = ''

    if (input.carcategory_id) {
      // Update
      const updated = await prisma.carcategory.update({
        where: { id: input.carcategory_id },
        data: {
          name: nameToSave,
          slug: slugToSave,
          description: input.carcategory_description ?? null,
          imageUrl: input.carcategory_imageUrl ?? null,
          displayOrder: input.carcategory_displayOrder
        }
      })
      savedCategoryId = updated.id
    } else {
      // Create
      const created = await prisma.carcategory.create({
        data: {
          name: nameToSave,
          slug: slugToSave,
          description: input.carcategory_description ?? null,
          imageUrl: input.carcategory_imageUrl ?? null,
          displayOrder: input.carcategory_displayOrder
        }
      })
      savedCategoryId = created.id
    }

    return {
      success: true,
      carcategory_id: savedCategoryId
    }
  })
)

/**
 * Delete Car Category
 * Deletion is blocked if there are still cars assigned to this category.
 */
export const deleteCarCategory = requireRole([UserRole.ADMIN])(
  withResult(async (input: DeleteCarCategoryInput): Promise<DeleteCarCategoryOutput> => {
    if (!input.carcategory_id) {
      throw new Error('Invalid Category ID')
    }

    // Domain constraint check: Ensure no cars are associated with this category
    const associatedCarsCount = await prisma.car.count({
      where: { categoryId: input.carcategory_id }
    })

    if (associatedCarsCount > 0) {
      throw new Error(`Cannot delete: ${associatedCarsCount} cars currently assigned to this category.`)
    }

    await prisma.carcategory.delete({
      where: { id: input.carcategory_id }
    })

    return { success: true }
  })
)
