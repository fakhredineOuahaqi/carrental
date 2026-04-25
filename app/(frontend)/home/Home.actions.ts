'use server'

// ===== Enums =====

/** 变速箱类型：手动(MANUAL) | 自动(AUTOMATIC) */
export type TransmissionType = 'MANUAL' | 'AUTOMATIC'

/** 燃油类型：汽油(PETROL) | 柴油(DIESEL) | 混动(HYBRID) | 电动(ELECTRIC) */
export type FuelType = 'PETROL' | 'DIESEL' | 'HYBRID' | 'ELECTRIC'

/** 文章分类：驾驶指南(DRIVING_GUIDE) | 机场租车(AIRPORT_RENTAL) | 公路旅行(ROAD_TRIP) | 旅游提示(TRAVEL_TIPS) | 商务差旅(BUSINESS_TRAVEL) */
export type ArticleCategory = 'DRIVING_GUIDE' | 'AIRPORT_RENTAL' | 'ROAD_TRIP' | 'TRAVEL_TIPS' | 'BUSINESS_TRAVEL'


// ===== Data Structures =====

export interface TrustMetrics {
  metrics_clients: number      // aggregated
  metrics_cars: number         // aggregated
  metrics_locations: number    // aggregated
}

export interface LocationItem {
  location_id: string          // data-from: location-id
  location_name: string        // data-from: location-name
  location_cityName: string    // data-from: location-cityName
  location_imageUrl: string | null // data-from: location-imageUrl
  location_isAirport: boolean  // data-from: location-isAirport
  location_airportCode: string | null // data-from: location-airportCode
}

export interface ServiceBenefitsJson {
  items?: string[]
}

export interface ServiceItem {
  service_id: string           // data-from: service-id
  service_title: string        // data-from: service-title
  service_description: string  // data-from: service-description
  service_iconUrl: string | null // data-from: service-iconUrl
  service_benefits: ServiceBenefitsJson | null // data-from: service-benefitsJson
}

export interface CarCategoryItem {
  category_id: string          // data-from: carcategory-id
  category_name: string        // data-from: carcategory-name
  category_slug: string        // data-from: carcategory-slug
}

export interface FeaturedCarItem {
  car_id: string                      // data-from: car-id
  car_slug: string                    // data-from: car-slug
  car_modelName: string               // data-from: car-modelName
  car_primaryImageUrl: string         // data-from: car-primaryImageUrl
  car_categoryId: string              // data-from: car-categoryId
  category_name: string               // data-from: carcategory-name
  car_transmission: TransmissionType  // data-from: car-transmission
  car_fuelType: FuelType              // data-from: car-fuelType
  car_seats: number                   // data-from: car-seats
  car_dailyRate: number               // data-from: car-dailyRate
}

export interface TestimonialItem {
  testimonial_id: string              // data-from: testimonial-id
  testimonial_customerName: string    // data-from: testimonial-customerName
  testimonial_photoUrl: string | null // data-from: testimonial-photoUrl
  testimonial_travelerType: string    // data-from: testimonial-travelerType
  testimonial_rating: number          // data-from: testimonial-rating
  testimonial_quote: string           // data-from: testimonial-quote
}

export interface BlogArticleItem {
  article_id: string                  // data-from: article-id
  article_title: string               // data-from: article-title
  article_slug: string                // data-from: article-slug
  article_featuredImageUrl: string    // data-from: article-featuredImageUrl
  article_category: ArticleCategory   // data-from: article-category
  article_excerpt: string             // data-from: article-excerpt
  article_estimatedReadTime: number   // data-from: article-estimatedReadTime
  article_publishDate: string | null  // data-from: article-publishDate
}


// ===== Input / Output =====

export interface GetTrustMetricsOutput {
  metrics: TrustMetrics
}

export interface GetLocationsOutput {
  locations: LocationItem[]
}

export interface GetServicesOutput {
  services: ServiceItem[]
}

export interface GetCarCategoriesOutput {
  categories: CarCategoryItem[]
}

export interface GetFeaturedCarsOutput {
  cars: FeaturedCarItem[]
}

export interface GetTestimonialsOutput {
  testimonials: TestimonialItem[]
}

export interface GetBlogArticlesOutput {
  articles: BlogArticleItem[]
}


// ===== Imports =====

import prisma from '@/tools/prisma'
import { withResult } from '@/frontend/action_utils'


// ===== Actions =====

export const getTrustMetrics = withResult(
  async (): Promise<GetTrustMetricsOutput> => {
    const clientsCount = await prisma.member.count({
      where: { role: 'CUSTOMER' }
    })
    
    const premiumCarsCount = await prisma.car.count({
      where: { status: 'AVAILABLE' }
    })
    
    const pickupPointsCount = await prisma.location.count({
      where: { status: 'ACTIVE' }
    })

    return {
      metrics: {
        metrics_clients: clientsCount,
        metrics_cars: premiumCarsCount,
        metrics_locations: pickupPointsCount
      }
    }
  }
)

export const getLocations = withResult(
  async (): Promise<GetLocationsOutput> => {
    const locationsData = await prisma.location.findMany({
      where: { status: 'ACTIVE' },
      orderBy: [
        { displayOrder: 'asc' },
        { createdAt: 'asc' }
      ]
    })

    return {
      locations: locationsData.map((loc) => ({
        location_id: loc.id,
        location_name: loc.name,
        location_cityName: loc.cityName,
        location_imageUrl: loc.imageUrl,
        location_isAirport: loc.isAirport,
        location_airportCode: loc.airportCode
      }))
    }
  }
)

export const getServices = withResult(
  async (): Promise<GetServicesOutput> => {
    const servicesData = await prisma.service.findMany({
      where: { status: 'ACTIVE' },
      orderBy: [
        { displayOrder: 'asc' },
        { createdAt: 'asc' }
      ],
      take: 6
    })

    return {
      services: servicesData.map((svc) => ({
        service_id: svc.id,
        service_title: svc.title,
        service_description: svc.description,
        service_iconUrl: svc.iconUrl,
        service_benefits: (svc.benefitsJson as unknown as ServiceBenefitsJson) || null
      }))
    }
  }
)

export const getCarCategories = withResult(
  async (): Promise<GetCarCategoriesOutput> => {
    const categoriesData = await prisma.carcategory.findMany({
      orderBy: [
        { displayOrder: 'asc' },
        { createdAt: 'asc' }
      ]
    })

    return {
      categories: categoriesData.map((cat) => ({
        category_id: cat.id,
        category_name: cat.name,
        category_slug: cat.slug
      }))
    }
  }
)

export const getFeaturedCars = withResult(
  async (): Promise<GetFeaturedCarsOutput> => {
    const carsData = await prisma.car.findMany({
      where: { 
        featured: true, 
        status: 'AVAILABLE' 
      },
      include: {
        category: true
      },
      orderBy: [
        { sortOrder: 'asc' },
        { createdAt: 'asc' }
      ],
      take: 6 // Reasonable default for a featured section
    })

    return {
      cars: carsData.map((car) => ({
        car_id: car.id,
        car_slug: car.slug,
        car_modelName: car.modelName,
        car_primaryImageUrl: car.primaryImageUrl,
        car_categoryId: car.categoryId,
        category_name: car.category.name,
        car_transmission: car.transmission as TransmissionType,
        car_fuelType: car.fuelType as FuelType,
        car_seats: car.seats,
        car_dailyRate: car.dailyRate.toNumber()
      }))
    }
  }
)

export const getTestimonials = withResult(
  async (): Promise<GetTestimonialsOutput> => {
    const testimonialsData = await prisma.testimonial.findMany({
      where: { status: 'ACTIVE' },
      orderBy: [
        { displayOrder: 'asc' },
        { createdAt: 'asc' }
      ]
    })

    return {
      testimonials: testimonialsData.map((t) => ({
        testimonial_id: t.id,
        testimonial_customerName: t.customerName,
        testimonial_photoUrl: t.photoUrl,
        testimonial_travelerType: t.travelerType,
        testimonial_rating: t.rating,
        testimonial_quote: t.quote
      }))
    }
  }
)

export const getBlogArticles = withResult(
  async (): Promise<GetBlogArticlesOutput> => {
    const articlesData = await prisma.article.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { publishDate: 'desc' },
      take: 3
    })

    return {
      articles: articlesData.map((art) => ({
        article_id: art.id,
        article_title: art.title,
        article_slug: art.slug,
        article_featuredImageUrl: art.featuredImageUrl,
        article_category: art.category as ArticleCategory,
        article_excerpt: art.excerpt,
        article_estimatedReadTime: art.estimatedReadTime,
        article_publishDate: art.publishDate ? art.publishDate.toISOString() : null
      }))
    }
  }
)
