// ================================================================
// 前端路由参数工具文件 (route-params.ts)
// ================================================================
// 说明：
// 1. 统一管理所有页面的路由定义、URL参数解析以及带类型的跳转方法。
// 2. 标注了各个参数在 Prisma Schema 中的表来源及字段，防止跨页面传错 ID。
// 3. 内置基于流程图推导出的页面跳转关系映射，支持大语言模型上下文提取。

import type { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

/**
 * 路由参数来源与描述元数据定义
 */
export interface ParamMeta {
  source_table: string;
  source_column: string;
  description: string;
}

/**
 * 工具函数：构造带有 Query 字符串的完整 URL
 */
function buildUrl(path: string, params: Record<string, string>): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v) sp.set(k, v);
  });
  const query = sp.toString();
  return query ? `${path}?${query}` : path;
}

// ================================================================
// F01 Home Page — 无入参
// ================================================================
export const Home = {
  id: 'F01',
  path: '/',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(Home.path)
};

// ================================================================
// F02 About Page — 无入参
// ================================================================
export const About = {
  id: 'F02',
  path: '/about',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(About.path)
};

// ================================================================
// F03 Fleet Page — 入参: categoryId, pickupLocationId, dropoffLocationId, pickupDate, returnDate, transmission, fuelType, seats, minPrice, maxPrice
// ================================================================
export const Fleet = {
  id: 'F03',
  path: '/fleet',
  paramsMeta: {
    categoryId: {
      source_table: 'carcategory',
      source_column: 'id',
      description: '主键，来自 carcategory.id',
    },
    pickupLocationId: {
      source_table: 'location',
      source_column: 'id',
      description: '主键，来自 location.id，表示起租地',
    },
    dropoffLocationId: {
      source_table: 'location',
      source_column: 'id',
      description: '主键，来自 location.id，表示还车地',
    },
    pickupDate: {
      source_table: 'none',
      source_column: 'none',
      description: 'Start date of the rental period',
    },
    returnDate: {
      source_table: 'none',
      source_column: 'none',
      description: 'End date of the rental period',
    },
    transmission: {
      source_table: 'car',
      source_column: 'transmission',
      description: '枚举变量: MANUAL / AUTOMATIC',
    },
    fuelType: {
      source_table: 'car',
      source_column: 'fuelType',
      description: '枚举变量: PETROL / DIESEL / HYBRID / ELECTRIC',
    },
    seats: {
      source_table: 'car',
      source_column: 'seats',
      description: '车辆座位数',
    },
    minPrice: {
      source_table: 'none',
      source_column: 'none',
      description: 'Minimum daily rate in Euro',
    },
    maxPrice: {
      source_table: 'none',
      source_column: 'none',
      description: 'Maximum daily rate in Euro',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { categoryId: string; pickupLocationId: string; dropoffLocationId: string; pickupDate: string; returnDate: string; transmission: string; fuelType: string; seats: string; minPrice: string; maxPrice: string; }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        categoryId: sp.get('categoryId') || '',
        pickupLocationId: sp.get('pickupLocationId') || '',
        dropoffLocationId: sp.get('dropoffLocationId') || '',
        pickupDate: sp.get('pickupDate') || '',
        returnDate: sp.get('returnDate') || '',
        transmission: sp.get('transmission') || '',
        fuelType: sp.get('fuelType') || '',
        seats: sp.get('seats') || '',
        minPrice: sp.get('minPrice') || '',
        maxPrice: sp.get('maxPrice') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(Fleet.path),
  navigateWithFilters: (router: AppRouterInstance, params: { categoryId: string; pickupLocationId: string; dropoffLocationId: string; pickupDate: string; returnDate: string; transmission: string; fuelType: string; seats: string; minPrice: string; maxPrice: string }) =>
    router.push(buildUrl(Fleet.path, params)),
};

// ================================================================
// F04 Fleet Detail Page — 入参: carSlug, pickupLocationId, dropoffLocationId, pickupDate, returnDate
// ================================================================
export const FleetDetail = {
  id: 'F04',
  path: '/fleetdetail',
  paramsMeta: {
    carSlug: {
      source_table: 'car',
      source_column: 'slug',
      description: '车辆的唯一 slug，来自 car.slug，替代主键使用',
    },
    pickupLocationId: {
      source_table: 'location',
      source_column: 'id',
      description: '主键，来自 location.id，预设的起租地',
    },
    dropoffLocationId: {
      source_table: 'location',
      source_column: 'id',
      description: '主键，来自 location.id，预设的还车地',
    },
    pickupDate: {
      source_table: 'none',
      source_column: 'none',
      description: 'Pre-selected pickup date for the booking form',
    },
    returnDate: {
      source_table: 'none',
      source_column: 'none',
      description: 'Pre-selected return date for the booking form',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { carSlug: string; pickupLocationId: string; dropoffLocationId: string; pickupDate: string; returnDate: string; }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        carSlug: sp.get('carSlug') || '',
        pickupLocationId: sp.get('pickupLocationId') || '',
        dropoffLocationId: sp.get('dropoffLocationId') || '',
        pickupDate: sp.get('pickupDate') || '',
        returnDate: sp.get('returnDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateWithCarSlug: (router: AppRouterInstance, params: { carSlug: string }) =>
    router.push(buildUrl(FleetDetail.path, params)),
  navigateWithBookingContext: (router: AppRouterInstance, params: { carSlug: string; pickupLocationId: string; dropoffLocationId: string; pickupDate: string; returnDate: string }) =>
    router.push(buildUrl(FleetDetail.path, params)),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(FleetDetail.path),
};

// ================================================================
// F05 Services Page — 入参: serviceSlug
// ================================================================
export const Services = {
  id: 'F05',
  path: '/services',
  paramsMeta: {
    serviceSlug: {
      source_table: 'service',
      source_column: 'slug',
      description: '唯一标识，来自 service.slug，用于滚动或高亮特定服务',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { serviceSlug: string; }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        serviceSlug: sp.get('serviceSlug') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(Services.path),
  navigateWithServiceSlug: (router: AppRouterInstance, params: { serviceSlug: string }) =>
    router.push(buildUrl(Services.path, params)),
};

// ================================================================
// F06 Locations Page — 无入参
// ================================================================
export const Locations = {
  id: 'F06',
  path: '/locations',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(Locations.path)
};

// ================================================================
// F07 FAQ Page — 入参: category
// ================================================================
export const Faq = {
  id: 'F07',
  path: '/faq',
  paramsMeta: {
    category: {
      source_table: 'faq',
      source_column: 'category',
      description: '枚举类，faqcategory（BOOKING/DOCUMENTS/PAYMENT/INSURANCE/AIRPORT_PICKUP）',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { category: string; }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        category: sp.get('category') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(Faq.path),
  navigateWithCategory: (router: AppRouterInstance, params: { category: string }) =>
    router.push(buildUrl(Faq.path, params)),
};

// ================================================================
// F08 Blog Page — 入参: category, page
// ================================================================
export const Blog = {
  id: 'F08',
  path: '/blog',
  paramsMeta: {
    category: {
      source_table: 'article',
      source_column: 'category',
      description: '博客分类，枚举 articlecategory',
    },
    page: {
      source_table: 'none',
      source_column: 'none',
      description: '分页页码，纯前端/查询用途',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { category: string; page: string; }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        category: sp.get('category') || '',
        page: sp.get('page') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(Blog.path),
  navigateWithCategory: (router: AppRouterInstance, params: { category: string }) =>
    router.push(buildUrl(Blog.path, params)),
  navigateWithPage: (router: AppRouterInstance, params: { page: string }) =>
    router.push(buildUrl(Blog.path, params)),
};

// ================================================================
// F09 Blog Detail Page — 入参: slug
// ================================================================
export const BlogDetail = {
  id: 'F09',
  path: '/blogdetail',
  paramsMeta: {
    slug: {
      source_table: 'article',
      source_column: 'slug',
      description: '唯一标识，来自 article.slug',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { slug: string; }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        slug: sp.get('slug') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateWithSlug: (router: AppRouterInstance, params: { slug: string }) =>
    router.push(buildUrl(BlogDetail.path, params)),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(BlogDetail.path),
};

// ================================================================
// F10 Contact Page — 入参: subject
// ================================================================
export const Contact = {
  id: 'F10',
  path: '/contact',
  paramsMeta: {
    subject: {
      source_table: 'contactinquiry',
      source_column: 'subject',
      description: '表单主题，预填充',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { subject: string; }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        subject: sp.get('subject') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(Contact.path),
  navigateWithSubject: (router: AppRouterInstance, params: { subject: string }) =>
    router.push(buildUrl(Contact.path, params)),
};

// ================================================================
// F11 Customer Login Page — 入参: redirect
// ================================================================
export const CustomerLogin = {
  id: 'F11',
  path: '/customerlogin',
  paramsMeta: {
    redirect: {
      source_table: 'none',
      source_column: 'none',
      description: '重定向地址（URL Path），登录成功后的跳转目标',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { redirect: string; }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        redirect: sp.get('redirect') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(CustomerLogin.path),
  navigateWithRedirect: (router: AppRouterInstance, params: { redirect: string }) =>
    router.push(buildUrl(CustomerLogin.path, params)),
};

// ================================================================
// F12 Customer Register Page — 无入参
// ================================================================
export const CustomerRegister = {
  id: 'F12',
  path: '/customerregister',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(CustomerRegister.path)
};

// ================================================================
// F13 Customer Dashboard — 无入参
// ================================================================
export const CustomerDashboard = {
  id: 'F13',
  path: '/customerdashboard',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(CustomerDashboard.path)
};

// ================================================================
// F14 Customer Bookings — 入参: status
// ================================================================
export const CustomerBookings = {
  id: 'F14',
  path: '/customerbookings',
  paramsMeta: {
    status: {
      source_table: 'booking',
      source_column: 'status',
      description: '枚举 bookingstatus: PENDING/CONFIRMED/ACTIVE/COMPLETED/CANCELLED',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { status: string; }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        status: sp.get('status') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(CustomerBookings.path),
  navigateWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(CustomerBookings.path, params)),
};

// ================================================================
// F15 Customer Booking Detail — 入参: bookingId
// ================================================================
export const CustomerBookingDetail = {
  id: 'F15',
  path: '/customerbookingdetail',
  paramsMeta: {
    bookingId: {
      source_table: 'booking',
      source_column: 'id',
      description: '主键，来自 booking.id',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { bookingId: string; }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        bookingId: sp.get('bookingId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateWithBookingId: (router: AppRouterInstance, params: { bookingId: string }) =>
    router.push(buildUrl(CustomerBookingDetail.path, params)),
};

// ================================================================
// F16 Customer Profile — 入参: status
// ================================================================
export const CustomerProfile = {
  id: 'F16',
  path: '/customerprofile',
  paramsMeta: {
    status: {
      source_table: 'none',
      source_column: 'none',
      description: 'Feedback status after profile update or password change (e.g., UPDATED/FAILED)',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { status: string; }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        status: sp.get('status') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(CustomerProfile.path),
  navigateWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(CustomerProfile.path, params)),
};

// ================================================================
// end
// ================================================================

export const FrontendRoutes = {
  Home,
  About,
  Fleet,
  FleetDetail,
  Services,
  Locations,
  Faq,
  Blog,
  BlogDetail,
  Contact,
  CustomerLogin,
  CustomerRegister,
  CustomerDashboard,
  CustomerBookings,
  CustomerBookingDetail,
  CustomerProfile,
};

// 页面ID字典映射
export const PAGE_ID_MAP: Record<string, string> = {
  'F01': 'Home',
  'F02': 'About',
  'F03': 'Fleet',
  'F04': 'FleetDetail',
  'F05': 'Services',
  'F06': 'Locations',
  'F07': 'Faq',
  'F08': 'Blog',
  'F09': 'BlogDetail',
  'F10': 'Contact',
  'F11': 'CustomerLogin',
  'F12': 'CustomerRegister',
  'F13': 'CustomerDashboard',
  'F14': 'CustomerBookings',
  'F15': 'CustomerBookingDetail',
  'F16': 'CustomerProfile',
};

// 页面跳转关系索引（基于 Flowchart 和关键交互映射）
export const NAVIGATION_MAP: Record<string, string[]> = {
  'F01': ['F03', 'F04', 'F09'],
  'F02': ['F03', 'F10'],
  'F03': ['F04'],
  'F04': ['F11', 'F12', 'F15'],
  'F05': ['F03', 'F10'],
  'F06': ['F03'],
  'F07': ['F10'],
  'F08': ['F09'],
  'F09': ['F03', 'F09'],
  'F10': [],
  'F11': ['F12', 'F13', 'F15'],
  'F12': ['F11', 'F13', 'F15'],
  'F13': ['F03', 'F15'],
  'F14': ['F15'],
  'F15': [],
  'F16': ['F16'],
};

/**
 * 传入页面 ID 或名称，从 route-params.ts 源文件中提取：
 *   1. 当前页面的 export const 代码块
 *   2. 当前页面所有跳转目标的 export const 代码块
 *
 * 返回的字符串可直接作为下游 AI prompt 的入参。
 * 支持 ID（F10）或名称（PaperCompose / papercompose），大小写不敏感。
 *
 * @example
 *   const text = getRouteContextText('F10', fileContent)
 *   const text = getRouteContextText('papercompose', fileContent)
 *   // 返回：PaperCompose + PaperList
 */
export function getRouteContextText(
  pageIdOrName: string,
  fileContent: string
): string {
  // 支持 ID（F10）或名称（PaperCompose），大小写不敏感
  let pageId = pageIdOrName
  let currentName = PAGE_ID_MAP[pageId]

  if (!currentName) {
    // 按名称查找（大小写不敏感）
    const lowerInput = pageIdOrName.toLowerCase()
    const entry = Object.entries(PAGE_ID_MAP).find(
      ([, name]) => name.toLowerCase() === lowerInput
    )
    if (entry) {
      pageId = entry[0]
      currentName = entry[1]
    }
  }

  if (!currentName) return `// 错误：未找到页面 ${pageIdOrName}`

  const targetIds = NAVIGATION_MAP[pageId] || []
  const targetNames = targetIds.map((id) => PAGE_ID_MAP[id]).filter(Boolean)

  // 按 "// ====" 分隔符切分文件为代码块
  const lines = fileContent.split('\n')
  const blocks: Record<string, string> = {}
  let currentBlock: string[] = []
  let currentBlockName = ''

  for (const line of lines) {
    if (line.startsWith('// ====')) {
      if (currentBlockName && currentBlock.length > 0) {
        blocks[currentBlockName] = currentBlock.join('\n').trim()
      }
      currentBlock = [line]
      currentBlockName = ''
      continue
    }
    const exportMatch = line.match(/^export const (\w+)\s*=/)
    if (exportMatch && !currentBlockName) {
      currentBlockName = exportMatch[1]
    }
    currentBlock.push(line)
  }
  if (currentBlockName && currentBlock.length > 0) {
    blocks[currentBlockName] = currentBlock.join('\n').trim()
  }

  function getBlock(name: string): string {
    return blocks[name] || `// 未找到 ${name} 的定义`
  }

  const parts: string[] = []
  parts.push('// ★★★ 当前页面 ★★★')
  parts.push(getBlock(currentName))
  if (targetNames.length > 0) {
    parts.push('// ★★★ 跳转目标页面（当前页面会 navigateTo 以下页面）★★★')
    for (const name of targetNames) {
      parts.push(getBlock(name))
    }
  }
  return parts.join('\n\n')
}
