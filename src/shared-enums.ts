/**
 * 枚举中心 — 从 prisma/schema.prisma 自动生成
 * 运行: npx tsx scripts/generate-schema-meta.ts
 * ⚠️ 请勿手动修改，schema 变更后重新生成
 */

export const memberrole = {
  CUSTOMER: 'CUSTOMER',
  ADMIN: 'ADMIN',
} as const
export type memberroleType = typeof memberrole[keyof typeof memberrole]

export const memberstatus = {
  ACTIVE: 'ACTIVE',
  DISABLED: 'DISABLED',
} as const
export type memberstatusType = typeof memberstatus[keyof typeof memberstatus]

export const carstatus = {
  AVAILABLE: 'AVAILABLE',
  UNAVAILABLE: 'UNAVAILABLE',
  MAINTENANCE: 'MAINTENANCE',
} as const
export type carstatusType = typeof carstatus[keyof typeof carstatus]

export const transmissiontype = {
  MANUAL: 'MANUAL',
  AUTOMATIC: 'AUTOMATIC',
} as const
export type transmissiontypeType = typeof transmissiontype[keyof typeof transmissiontype]

export const fueltype = {
  PETROL: 'PETROL',
  DIESEL: 'DIESEL',
  HYBRID: 'HYBRID',
  ELECTRIC: 'ELECTRIC',
} as const
export type fueltypeType = typeof fueltype[keyof typeof fueltype]

export const bookingstatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  ACTIVE: 'ACTIVE',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
} as const
export type bookingstatusType = typeof bookingstatus[keyof typeof bookingstatus]

export const bookingratetype = {
  DAILY: 'DAILY',
  WEEKLY: 'WEEKLY',
  MONTHLY: 'MONTHLY',
} as const
export type bookingratetypeType = typeof bookingratetype[keyof typeof bookingratetype]

export const locationstatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
} as const
export type locationstatusType = typeof locationstatus[keyof typeof locationstatus]

export const servicestatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
} as const
export type servicestatusType = typeof servicestatus[keyof typeof servicestatus]

export const faqstatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
} as const
export type faqstatusType = typeof faqstatus[keyof typeof faqstatus]

export const faqcategory = {
  BOOKING: 'BOOKING',
  DOCUMENTS: 'DOCUMENTS',
  PAYMENT: 'PAYMENT',
  INSURANCE: 'INSURANCE',
  AIRPORT_PICKUP: 'AIRPORT_PICKUP',
} as const
export type faqcategoryType = typeof faqcategory[keyof typeof faqcategory]

export const testimonialstatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
} as const
export type testimonialstatusType = typeof testimonialstatus[keyof typeof testimonialstatus]

export const articlestatus = {
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
} as const
export type articlestatusType = typeof articlestatus[keyof typeof articlestatus]

export const articlecategory = {
  DRIVING_GUIDE: 'DRIVING_GUIDE',
  AIRPORT_RENTAL: 'AIRPORT_RENTAL',
  ROAD_TRIP: 'ROAD_TRIP',
  TRAVEL_TIPS: 'TRAVEL_TIPS',
  BUSINESS_TRAVEL: 'BUSINESS_TRAVEL',
} as const
export type articlecategoryType = typeof articlecategory[keyof typeof articlecategory]

export const inquirystatus = {
  UNREAD: 'UNREAD',
  READ: 'READ',
} as const
export type inquirystatusType = typeof inquirystatus[keyof typeof inquirystatus]

/** 所有枚举名称列表 */
export const ALL_ENUMS = ['memberrole', 'memberstatus', 'carstatus', 'transmissiontype', 'fueltype', 'bookingstatus', 'bookingratetype', 'locationstatus', 'servicestatus', 'faqstatus', 'faqcategory', 'testimonialstatus', 'articlestatus', 'articlecategory', 'inquirystatus'] as const
