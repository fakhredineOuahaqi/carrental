'use client'
import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Services, Fleet, Contact } from '@/frontend/route-params';
import type { ServiceItem, ServiceStatus } from '@/frontend/actions/Services';
import { getActiveServiceList } from '@/frontend/actions/Services';
import { toast } from 'sonner';

// ===== 枚举映射 =====
const SERVICE_STATUS_LABELS: Record<ServiceStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

export interface ServicesState {
  /** 服务列表数据 */
  services: ServiceItem[];
  /** 加载状态 */
  isLoading: boolean;
}

export interface ServicesHandlers {
  /** 点击预订服务，跳转至联系页面并带上主题 */
  handleServiceClick: (slug: string) => void;
  /** 点击探索车队，跳转至车队列表 */
  handleExploreFleetClick: () => void;
  /** 点击联系礼宾，跳转至联系页面 */
  handleContactConciergeClick: () => void;
}

export const useServices = (): { state: ServicesState; handlers: ServicesHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { serviceSlug } = Services.getParams(searchParams);

  // ===== State =====
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // ===== Handlers =====
  const loadServices = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getActiveServiceList({});
      setServices(data.list);
    } catch (error) {
      toast.error('Failed to load services.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleServiceClick = useCallback((slug: string) => {
    Contact.navigateWithSubject(router, { subject: slug });
  }, [router]);

  const handleExploreFleetClick = useCallback(() => {
    Fleet.navigateToDefault(router);
  }, [router]);

  const handleContactConciergeClick = useCallback(() => {
    Contact.navigateToDefault(router);
  }, [router]);

  // ===== Effects =====
  useEffect(() => {
    loadServices();
  }, [loadServices]);

  useEffect(() => {
    if (!isLoading && serviceSlug) {
      const targetElement = document.getElementById(serviceSlug);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [isLoading, serviceSlug]);

  return {
    state: {
      services,
      isLoading,
    },
    handlers: {
      handleServiceClick,
      handleExploreFleetClick,
      handleContactConciergeClick,
    },
  };
};
