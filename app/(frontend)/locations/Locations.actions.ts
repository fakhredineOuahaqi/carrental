'use server'

import prisma from '@/tools/prisma'
import { withResult } from '@/frontend/action_utils'

// ===== Enums =====
/** 位置状态：激活(ACTIVE) | 停用(INACTIVE) */
export type LocationStatus = 'ACTIVE' | 'INACTIVE'

// ===== Data Structures =====
export interface LocationItem {
  location_id: string           // data-from: location-id
  location_name: string         // data-from: location-name
  location_city_name: string    // data-from: location-cityName
  location_short_note: string | null // data-from: location-shortNote
  location_image_url: string | null  // data-from: location-imageUrl
  location_is_airport: boolean  // data-from: location-isAirport
  location_airport_name: string | null // data-from: location-airportName
  location_airport_code: string | null // data-from: location-airportCode
}

// ===== Input / Output =====
export interface GetActiveLocationsOutput {
  cities: LocationItem[]
  airports: LocationItem[]
}

// ===== Actions =====

/**
 * 获取所有激活状态的取车/还车地点，并按城市中心和机场分类返回
 * 供 F06 Locations 页面展示网格列表使用
 */
export const getActiveLocations = withResult(
  async (): Promise<GetActiveLocationsOutput> => {
    // 根据领域约束：前台仅展示 status = ACTIVE 的记录，且按 displayOrder ASC, createdAt ASC 排序
    const locations = await prisma.location.findMany({
      where: {
        status: 'ACTIVE',
      },
      orderBy: [
        { displayOrder: 'asc' },
        { createdAt: 'asc' },
      ],
    })

    const formattedLocations: LocationItem[] = locations.map((loc) => ({
      location_id: loc.id,
      location_name: loc.name,
      location_city_name: loc.cityName,
      location_short_note: loc.shortNote,
      location_image_url: loc.imageUrl,
      location_is_airport: loc.isAirport,
      location_airport_name: loc.airportName,
      location_airport_code: loc.airportCode,
    }))

    return {
      cities: formattedLocations.filter((loc) => !loc.location_is_airport),
      airports: formattedLocations.filter((loc) => loc.location_is_airport),
    }
  }
)
