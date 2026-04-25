'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { useUserSession } from '@/tools/FrontendSession'

import {
  FleetDetail,
  CustomerLogin,
  CustomerBookingDetail
} from '@/frontend/route-params'

import type {
  CarDetailItem,
  RelatedCarItem,
  LocationOption,
  CarStatus,
  TransmissionType,
  FuelType,
  RateType,
  CalculateBookingPriceOutput
} from '@/frontend/actions/FleetDetail'

import {
  getFleetDetail,
  getActiveLocations,
  calculateBookingPrice,
  submitBooking
} from '@/frontend/actions/FleetDetail'

// ===== 结构体 =====
export interface BookingForm {
  pickupLocationId: string
  dropoffLocationId: string
  pickupDate: string
  returnDate: string
}

// ===== 页面入参获取逻辑 =====
const getParams = (() => {
  const cache = new WeakMap<
    URLSearchParams,
    {
      carSlug: string
      pickupLocationId: string
      dropoffLocationId: string
      pickupDate: string
      returnDate: string
    }
  >()
  return (sp: URLSearchParams) => {
    if (cache.has(sp)) return cache.get(sp)!
    const result = {
      carSlug: sp.get('carSlug') || '',
      pickupLocationId: sp.get('pickupLocationId') || '',
      dropoffLocationId: sp.get('dropoffLocationId') || '',
      pickupDate: sp.get('pickupDate') || '',
      returnDate: sp.get('returnDate') || ''
    }
    cache.set(sp, result)
    return result
  }
})()

// ===== 枚举映射 =====
const STATUS_LABELS: Record<CarStatus, string> = {
  AVAILABLE: 'Available',
  UNAVAILABLE: 'Unavailable',
  MAINTENANCE: 'Maintenance'
}

const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  MANUAL: 'Manual',
  AUTOMATIC: 'Automatic'
}

const FUEL_LABELS: Record<FuelType, string> = {
  PETROL: 'Petrol',
  DIESEL: 'Diesel',
  HYBRID: 'Hybrid',
  ELECTRIC: 'Electric'
}

const RATE_TYPE_LABELS: Record<RateType, string> = {
  DAILY: 'Daily',
  WEEKLY: 'Weekly',
  MONTHLY: 'Monthly'
}

export interface FleetDetailState {
  /** 初始加载状态 */
  initLoading: boolean
  /** 汽车详情数据 */
  car: CarDetailItem | null
  /** 相关推荐车型 */
  relatedCars: RelatedCarItem[]
  /** 门店地点选项 */
  locations: LocationOption[]
  /** 当前主图展示 URL */
  activeImageUrl: string
  /** 预订表单数据 */
  bookingForm: BookingForm
  /** 预估价格结果 */
  priceEst: CalculateBookingPriceOutput | null
  /** 价格计算中状态 */
  calculatingPrice: boolean
  /** 表单提交中状态 */
  submitting: boolean
  /** 车辆是否可用 */
  isAvailable: boolean
  /** 枚举文本标签映射 */
  labels: {
    status: Record<CarStatus, string>
    transmission: Record<TransmissionType, string>
    fuel: Record<FuelType, string>
    rateType: Record<RateType, string>
  }
}

export interface FleetDetailHandlers {
  /** 表单通用字段变更 */
  handleFormChange: <K extends keyof BookingForm>(field: K, value: BookingForm[K]) => void
  /** 输入框组合输入开始（中文输入法处理） */
  handleInputCompositionStart: () => void
  /** 输入框组合输入结束（中文输入法处理） */
  handleInputCompositionEnd: <K extends keyof BookingForm>(field: K, e: React.CompositionEvent<HTMLInputElement>) => void
  /** 输入框数值变更 */
  handleInputChange: <K extends keyof BookingForm>(field: K, e: React.ChangeEvent<HTMLInputElement>) => void
  /** 提交预订表单 */
  submitBookingForm: () => Promise<void>
  /** 切换相册展示图 */
  setActiveImageUrl: (url: string) => void
  /** 跳转至关联车辆详情 */
  navigateToCar: (carSlug: string) => void
}

export const useFleetDetail = (): { state: FleetDetailState; handlers: FleetDetailHandlers } => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { carSlug, pickupLocationId, dropoffLocationId, pickupDate, returnDate } = getParams(searchParams)
  const session = useUserSession()

  const [initLoading, setInitLoading] = useState(true)
  const [car, setCar] = useState<CarDetailItem | null>(null)
  const [relatedCars, setRelatedCars] = useState<RelatedCarItem[]>([])
  const [locations, setLocations] = useState<LocationOption[]>([])
  const [activeImageUrl, setActiveImageUrl] = useState<string>('')
  
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    pickupLocationId: '',
    dropoffLocationId: '',
    pickupDate: '',
    returnDate: ''
  })
  const [priceEst, setPriceEst] = useState<CalculateBookingPriceOutput | null>(null)
  const [calculatingPrice, setCalculatingPrice] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const isComposingRef = useRef(false)

  useEffect(() => {
    if (!carSlug) {
      setInitLoading(false)
      return
    }

    const loadData = async () => {
      try {
        setInitLoading(true)
        const [detailRes, locationsRes] = await Promise.all([
          getFleetDetail({ car_slug: carSlug }),
          getActiveLocations()
        ])

        setCar(detailRes.car)
        setRelatedCars(detailRes.related_cars)
        setActiveImageUrl(detailRes.car.primary_image_url)
        setLocations(locationsRes.locations)

        const pendingDraftJson = localStorage.getItem('pendingBooking')
        let parsedDraft: BookingForm | null = null
        if (pendingDraftJson) {
          try {
            parsedDraft = JSON.parse(pendingDraftJson)
          } catch (e) {
            // ignore
          }
        }

        if (session.token && parsedDraft && parsedDraft.pickupLocationId) {
          setBookingForm(parsedDraft)
          localStorage.removeItem('pendingBooking')
          toast.info('Restored your pending booking details.')
        } else {
          setBookingForm({
            pickupLocationId: pickupLocationId,
            dropoffLocationId: dropoffLocationId || pickupLocationId,
            pickupDate: pickupDate,
            returnDate: returnDate
          })
        }
      } catch (err: any) {
        toast.error(err.message || 'Failed to load fleet details.')
      } finally {
        setInitLoading(false)
      }
    }

    loadData()
  }, [carSlug, pickupLocationId, dropoffLocationId, pickupDate, returnDate, session.token])

  const formPickupDate = bookingForm.pickupDate
  const formReturnDate = bookingForm.returnDate
  const carId = car?.car_id

  useEffect(() => {
    if (!carId || !formPickupDate || !formReturnDate) {
      setPriceEst(null)
      return
    }

    const calcPrice = async () => {
      try {
        setCalculatingPrice(true)
        const pDate = new Date(formPickupDate)
        const rDate = new Date(formReturnDate)

        if (isNaN(pDate.getTime()) || isNaN(rDate.getTime()) || rDate.getTime() <= pDate.getTime()) {
          setPriceEst(null)
          return
        }

        const res = await calculateBookingPrice({
          car_id: carId,
          pickup_date: pDate.toISOString(),
          return_date: rDate.toISOString()
        })
        setPriceEst(res)
      } catch (err: any) {
        setPriceEst(null)
      } finally {
        setCalculatingPrice(false)
      }
    }

    calcPrice()
  }, [carId, formPickupDate, formReturnDate])

  const handleFormChange = useCallback(<K extends keyof BookingForm>(field: K, value: BookingForm[K]) => {
    setBookingForm(prev => ({ ...prev, [field]: value }))
  }, [])

  const handleInputCompositionStart = useCallback(() => {
    isComposingRef.current = true
  }, [])

  const handleInputCompositionEnd = useCallback(<K extends keyof BookingForm>(field: K, e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false
    handleFormChange(field, e.currentTarget.value as BookingForm[K])
  }, [handleFormChange])

  const handleInputChange = useCallback(<K extends keyof BookingForm>(field: K, e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value as BookingForm[K]
    if (!isComposingRef.current) {
      handleFormChange(field, val)
    }
  }, [handleFormChange])

  const submitBookingForm = useCallback(async () => {
    if (!car) return
    if (!bookingForm.pickupLocationId || !bookingForm.dropoffLocationId || !bookingForm.pickupDate || !bookingForm.returnDate) {
      toast.error('Please fill in all booking fields.')
      return
    }

    if (!session.token) {
      localStorage.setItem('pendingBooking', JSON.stringify(bookingForm))
      toast.info('Please log in to continue your booking.')
      const redirectPath = `${window.location.pathname}${window.location.search}`
      CustomerLogin.navigateWithRedirect(router, { redirect: redirectPath })
      return
    }

    try {
      setSubmitting(true)
      const pDateISO = new Date(bookingForm.pickupDate).toISOString()
      const rDateISO = new Date(bookingForm.returnDate).toISOString()

      const res = await submitBooking({
        car_id: car.car_id,
        pickup_location_id: bookingForm.pickupLocationId,
        dropoff_location_id: bookingForm.dropoffLocationId,
        pickup_date: pDateISO,
        return_date: rDateISO
      })

      toast.success('Booking successfully submitted!')
      CustomerBookingDetail.navigateWithBookingId(router, { bookingId: res.booking_id })
    } catch (err: any) {
      toast.error(err.message || 'Failed to submit booking.')
    } finally {
      setSubmitting(false)
    }
  }, [car, bookingForm, session.token, router])

  const navigateToCar = useCallback((slug: string) => {
    FleetDetail.navigateWithCarSlug(router, { carSlug: slug })
  }, [router])

  const isAvailable = car?.status === 'AVAILABLE'

  const state: FleetDetailState = {
    initLoading,
    car,
    relatedCars,
    locations,
    activeImageUrl,
    bookingForm,
    priceEst,
    calculatingPrice,
    submitting,
    isAvailable,
    labels: {
      status: STATUS_LABELS,
      transmission: TRANSMISSION_LABELS,
      fuel: FUEL_LABELS,
      rateType: RATE_TYPE_LABELS
    }
  }

  const handlers: FleetDetailHandlers = {
    handleFormChange,
    handleInputCompositionStart,
    handleInputCompositionEnd,
    handleInputChange,
    submitBookingForm,
    setActiveImageUrl,
    navigateToCar
  }

  return { state, handlers }
}
