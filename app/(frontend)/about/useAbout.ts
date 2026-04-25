'use client'
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Fleet, Contact } from '@/frontend/route-params';
import type { TrustMetric } from '@/frontend/actions/About';
import { getAboutPageData } from '@/frontend/actions/About';
import { toast } from "sonner";

// ===== 常量数据预定义 =====
const CORE_VALUES = [
  {
    title: "Absolute Reliability",
    description: "Every engine analyzed, every leather seat conditioned before the keys touch your hand."
  },
  {
    title: "Transparent Elegance",
    description: "Clear pricing in Euros. No complex clauses, just straightforward, honest premium service."
  },
  {
    title: "Local Mastery",
    description: "Deep knowledge of Moroccan terrain, offering bespoke routing advice for the ultimate drive."
  },
  {
    title: "Uncompromised Quality",
    description: "Only the latest models, featuring top-tier trims, advanced driver assistance, and flawless interiors."
  }
];

const ADVANTAGES = {
  booking: [
    "Seamless digital booking engine.",
    "Instant confirmation of specific models.",
    "Flexible VIP airport pickup & hotel return."
  ],
  driving: [
    "Rigorous multi-point maintenance protocol.",
    "Comprehensive premium insurance coverage.",
    "Immediate roadside assistance, anywhere in Morocco."
  ]
};

export interface AboutState {
  /** 是否正在加载数据 */
  loading: boolean;
  /** 信任指标统计数据 */
  metrics: TrustMetric[];
  /** 核心价值观配置 */
  coreValues: typeof CORE_VALUES;
  /** 服务优势配置 */
  advantages: typeof ADVANTAGES;
}

export interface AboutHandlers {
  /** 导航至车队列表页面 */
  handleExploreFleet: () => void;
  /** 导航至联系我们页面 */
  handleContactConcierge: () => void;
}

export const useAbout = (): { state: AboutState, handlers: AboutHandlers } => {
  const router = useRouter();

  // ===== State =====
  const [loading, setLoading] = useState<boolean>(true);
  const [metrics, setMetrics] = useState<TrustMetric[]>([]);

  // ===== Effects =====
  useEffect(() => {
    let mounted = true;
    
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getAboutPageData();
        if (mounted) {
          setMetrics(data.metrics);
        }
      } catch (error) {
        if (mounted) {
          toast.error("Failed to load about page information.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      mounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleExploreFleet = () => {
    Fleet.navigateToDefault(router);
  };

  const handleContactConcierge = () => {
    Contact.navigateToDefault(router);
  };

  return {
    state: {
      loading,
      metrics,
      coreValues: CORE_VALUES,
      advantages: ADVANTAGES,
    },
    handlers: {
      handleExploreFleet,
      handleContactConcierge,
    }
  };
};
