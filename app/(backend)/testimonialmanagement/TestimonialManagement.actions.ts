'use server'

// ===== Enums =====
/** Status: Active(ACTIVE) | Inactive(INACTIVE) */
export type TestimonialStatus = 'ACTIVE' | 'INACTIVE'

/** Sort By options */
export type TestimonialSortBy = 'DATE_ADDED' | 'DISPLAY_ORDER' | 'RATING'

// ===== Data Structures =====
export interface TestimonialItem {
  id: string                // data-from: testimonial-id
  customerName: string      // data-from: testimonial-customerName
  photoUrl: string | null   // data-from: testimonial-photoUrl
  travelerType: string      // data-from: testimonial-travelerType
  rating: number            // data-from: testimonial-rating
  quote: string             // data-from: testimonial-quote
  displayOrder: number      // data-from: testimonial-displayOrder
  status: TestimonialStatus // data-from: testimonial-status
  createdAt: Date           // data-from: testimonial-createdAt
  updatedAt: Date           // data-from: testimonial-updatedAt
}

// ===== Input / Output =====
export interface GetTestimonialListInput {
  keyword?: string
  status?: TestimonialStatus
  sortBy?: TestimonialSortBy
  page?: number
  pageSize?: number
}

export interface GetTestimonialListOutput {
  list: TestimonialItem[]
  total: number
}

export interface GetTestimonialDetailInput {
  id: string
}

export interface GetTestimonialDetailOutput {
  testimonial: TestimonialItem | null
}

export interface CreateTestimonialInput {
  customerName: string
  photoUrl?: string | null
  travelerType: string
  rating: number
  quote: string
  displayOrder: number
  status: TestimonialStatus
}

export interface CreateTestimonialOutput {
  id: string
}

export interface UpdateTestimonialInput {
  id: string
  customerName: string
  photoUrl?: string | null
  travelerType: string
  rating: number
  quote: string
  displayOrder: number
  status: TestimonialStatus
}

export interface UpdateTestimonialOutput {
  success: boolean
}

export interface DeleteTestimonialInput {
  id: string
}

export interface DeleteTestimonialOutput {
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
export const getTestimonialList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetTestimonialListInput): Promise<GetTestimonialListOutput> => {
    const { keyword, status, sortBy, page = 1, pageSize = 20 } = input
    const skip = (Math.max(1, page) - 1) * pageSize
    const take = pageSize

    const where: any = {}
    if (keyword) {
      where.customerName = { contains: keyword }
    }
    if (status) {
      where.status = status.toUpperCase()
    }

    let orderBy: any[] = [{ createdAt: 'desc' }]
    if (sortBy === 'DISPLAY_ORDER') {
      orderBy = [{ displayOrder: 'asc' }, { createdAt: 'desc' }]
    } else if (sortBy === 'RATING') {
      orderBy = [{ rating: 'desc' }, { createdAt: 'desc' }]
    } else if (sortBy === 'DATE_ADDED') {
      orderBy = [{ createdAt: 'desc' }]
    }

    const [total, records] = await prisma.$transaction([
      prisma.testimonial.count({ where }),
      prisma.testimonial.findMany({
        where,
        orderBy,
        skip,
        take,
      })
    ])

    const list: TestimonialItem[] = records.map(record => ({
      id: record.id,
      customerName: record.customerName,
      photoUrl: record.photoUrl,
      travelerType: record.travelerType,
      rating: record.rating,
      quote: record.quote,
      displayOrder: record.displayOrder,
      status: record.status as TestimonialStatus,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    }))

    return { total, list }
  })
)

export const getTestimonialDetail = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetTestimonialDetailInput): Promise<GetTestimonialDetailOutput> => {
    const record = await prisma.testimonial.findUnique({
      where: { id: input.id }
    })

    if (!record) {
      return { testimonial: null }
    }

    return {
      testimonial: {
        id: record.id,
        customerName: record.customerName,
        photoUrl: record.photoUrl,
        travelerType: record.travelerType,
        rating: record.rating,
        quote: record.quote,
        displayOrder: record.displayOrder,
        status: record.status as TestimonialStatus,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
      }
    }
  })
)

export const createTestimonial = requireRole([UserRole.ADMIN])(
  withResult(async (input: CreateTestimonialInput): Promise<CreateTestimonialOutput> => {
    if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
      throw new Error('Rating must be an integer between 1 and 5.')
    }

    const newTestimonial = await prisma.testimonial.create({
      data: {
        customerName: input.customerName,
        photoUrl: input.photoUrl ?? null,
        travelerType: input.travelerType,
        rating: input.rating,
        quote: input.quote,
        displayOrder: input.displayOrder,
        status: input.status.toUpperCase() as any,
      }
    })

    return { id: newTestimonial.id }
  })
)

export const updateTestimonial = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateTestimonialInput): Promise<UpdateTestimonialOutput> => {
    if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
      throw new Error('Rating must be an integer between 1 and 5.')
    }

    const existing = await prisma.testimonial.findUnique({
      where: { id: input.id }
    })
    
    if (!existing) {
      throw new Error('Testimonial not found.')
    }

    await prisma.testimonial.update({
      where: { id: input.id },
      data: {
        customerName: input.customerName,
        photoUrl: input.photoUrl ?? null,
        travelerType: input.travelerType,
        rating: input.rating,
        quote: input.quote,
        displayOrder: input.displayOrder,
        status: input.status.toUpperCase() as any,
      }
    })

    return { success: true }
  })
)

export const deleteTestimonial = requireRole([UserRole.ADMIN])(
  withResult(async (input: DeleteTestimonialInput): Promise<DeleteTestimonialOutput> => {
    const existing = await prisma.testimonial.findUnique({
      where: { id: input.id }
    })

    if (!existing) {
      throw new Error('Testimonial not found.')
    }

    await prisma.testimonial.delete({
      where: { id: input.id }
    })

    return { success: true }
  })
)
