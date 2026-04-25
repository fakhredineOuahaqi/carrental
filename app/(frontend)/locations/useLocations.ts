'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Fleet } from '@/frontend/route-params';
import { getActiveLocations } from '@/frontend/actions/Locations';
import type { LocationStatus, LocationItem, GetActiveLocationsOutput } from '@/frontend/actions/Locations';
import { toast } from "sonner";

// ===== 枚举映射 =====
export const LOCATION_STATUS_LABELS: Record<LocationStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

// Export States
export interface LocationsState {
  /** 是否正在加载数据 */
  loading: boolean;
  /** 活跃位置数据 */
  locationsData: GetActiveLocationsOutput | null;
}

// Export Handlers
export interface LocationsHandlers {
  /** 选择特定位置并跳转至车队列表 */
  handleLocationSelect: (locationId: string) => void;
  /** 跳转至完整车队列表 */
  handleBrowseFleetClick: () => void;
}

export function useLocations(): {
  state: LocationsState;
  handlers: LocationsHandlers;
} {
  const router = useRouter();

  // ===== State =====
  const [loading, setLoading] = useState<boolean>(true);
  const [locationsData, setLocationsData] = useState<GetActiveLocationsOutput | null>(null);

  // ===== Effects =====
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        setLoading(true);
        const data = await getActiveLocations();
        setLocationsData(data);
      } catch (error: unknown) {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error('An unexpected error occurred while loading locations.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchLocations();
  }, []);

  // ===== Handlers =====
  const handleLocationSelect = (locationId: string) => {
    Fleet.navigateWithFilters(router, {
      categoryId: '',
      pickupLocationId: locationId,
      dropoffLocationId: '',
      pickupDate: '',
      returnDate: '',
      transmission: '',
      fuelType: '',
      seats: '',
      minPrice: '',
      maxPrice: '',
    });
  };

  const handleBrowseFleetClick = () => {
    Fleet.navigateToDefault(router);
  };

  return {
    state: {
      loading,
      locationsData,
    },
    handlers: {
      handleLocationSelect,
      handleBrowseFleetClick,
    },
  };
}
