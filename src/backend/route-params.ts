// ================================================================
// 路由参数工具文件 (Route Params Utility)
// 核心目标：统一所有页面的 URL 参数解析和跳转方法，标注参数的数据库来源，防止跨页面传错 ID。
// 适用平台：backend
// ================================================================

// 根据具体框架替换导入路径（如 Next.js 的 next/navigation 或 next/router）
export interface AppRouterInstance {
  push: (href: string) => void;
  replace?: (href: string) => void;
  back?: () => void;
}

export interface ParamMeta {
  source_table: string;
  source_column: string;
  description: string;
}

function buildUrl(path: string, params: Record<string, string>): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v) sp.set(k, v);
  });
  const query = sp.toString();
  return query ? `${path}?${query}` : path;
}

// ================================================================
// B01 Admin Login Page — 无入参
// ================================================================
export const AdminLogin = {
  id: 'B01',
  path: '/adminlogin',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AdminLogin.path)
};

// ================================================================
// B02 Admin Register Page — 无入参
// ================================================================
export const AdminRegister = {
  id: 'B02',
  path: '/adminregister',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AdminRegister.path)
};

// ================================================================
// B03 Admin Dashboard — 无入参
// ================================================================
export const AdminDashboard = {
  id: 'B03',
  path: '/admindashboard',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AdminDashboard.path)
};

// ================================================================
// B04 Car Management — 入参: categoryId, status, carId
// ================================================================
export const CarManagement = {
  id: 'B04',
  path: '/carmanagement',
  paramsMeta: {
    categoryId: {
      source_table: 'carcategory',
      source_column: 'id',
      description: '关联 carcategory 表的主键，用于筛选分类下的车辆',
    },
    status: {
      source_table: 'car',
      source_column: 'status',
      description: '车辆状态枚举值过滤 (AVAILABLE/UNAVAILABLE/MAINTENANCE)',
    },
    carId: {
      source_table: 'car',
      source_column: 'id',
      description: 'car 表的主键，用于指定编辑的特定车辆记录',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { categoryId: string; status: string; carId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        categoryId: sp.get('categoryId') || '',
        status: sp.get('status') || '',
        carId: sp.get('carId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(CarManagement.path),
  navigateToByCategory: (router: AppRouterInstance, params: { categoryId: string }) =>
    router.push(buildUrl(CarManagement.path, params)),
  navigateToByStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(CarManagement.path, params)),
  navigateToEdit: (router: AppRouterInstance, params: { carId: string }) =>
    router.push(buildUrl(CarManagement.path, params)),
};

// ================================================================
// B05 Car Category Management — 入参: carcategoryId
// ================================================================
export const CarCategoryManagement = {
  id: 'B05',
  path: '/carcategorymanagement',
  paramsMeta: {
    carcategoryId: {
      source_table: 'carcategory',
      source_column: 'id',
      description: 'carcategory 表的主键，用于指定编辑的车辆分类记录',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { carcategoryId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        carcategoryId: sp.get('carcategoryId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(CarCategoryManagement.path),
  navigateToEdit: (router: AppRouterInstance, params: { carcategoryId: string }) =>
    router.push(buildUrl(CarCategoryManagement.path, params)),
};

// ================================================================
// B06 Location Management — 入参: locationId, status
// ================================================================
export const LocationManagement = {
  id: 'B06',
  path: '/locationmanagement',
  paramsMeta: {
    locationId: {
      source_table: 'location',
      source_column: 'id',
      description: 'location 表的主键，用于指定编辑的网点记录',
    },
    status: {
      source_table: 'location',
      source_column: 'status',
      description: '网点状态枚举值过滤 (ACTIVE/INACTIVE)',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { locationId: string; status: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        locationId: sp.get('locationId') || '',
        status: sp.get('status') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(LocationManagement.path),
  navigateToEdit: (router: AppRouterInstance, params: { locationId: string }) =>
    router.push(buildUrl(LocationManagement.path, params)),
  navigateToByStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(LocationManagement.path, params)),
};

// ================================================================
// B07 Booking Management — 入参: status, keyword
// ================================================================
export const BookingManagement = {
  id: 'B07',
  path: '/bookingmanagement',
  paramsMeta: {
    status: {
      source_table: 'booking',
      source_column: 'status',
      description: '订单状态枚举值过滤 (PENDING/CONFIRMED/ACTIVE/COMPLETED/CANCELLED)',
    },
    keyword: {
      source_table: 'booking',
      source_column: 'bookingCode',
      description: '用于搜索的关键字，匹配 booking 表的 bookingCode 或关联用户的账号',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { status: string; keyword: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        status: sp.get('status') || '',
        keyword: sp.get('keyword') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(BookingManagement.path),
  navigateToByStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(BookingManagement.path, params)),
  navigateToSearch: (router: AppRouterInstance, params: { keyword: string }) =>
    router.push(buildUrl(BookingManagement.path, params)),
};

// ================================================================
// B08 Booking Detail — 入参: bookingId
// ================================================================
export const BookingDetail = {
  id: 'B08',
  path: '/bookingdetail',
  paramsMeta: {
    bookingId: {
      source_table: 'booking',
      source_column: 'id',
      description: 'booking 表的主键，用于获取特定订单的详情数据',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { bookingId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        bookingId: sp.get('bookingId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDetail: (router: AppRouterInstance, params: { bookingId: string }) =>
    router.push(buildUrl(BookingDetail.path, params)),
};

// ================================================================
// B09 Customer Management — 入参: memberId, searchKeyword
// ================================================================
export const CustomerManagement = {
  id: 'B09',
  path: '/customermanagement',
  paramsMeta: {
    memberId: {
      source_table: 'member',
      source_column: 'id',
      description: 'member 表的主键，用于查看特定客户详情及预订历史',
    },
    searchKeyword: {
      source_table: 'member',
      source_column: 'account',
      description: '用于搜索的关键字，匹配 member 表的 account, name 或 email',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { memberId: string; searchKeyword: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        memberId: sp.get('memberId') || '',
        searchKeyword: sp.get('searchKeyword') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(CustomerManagement.path),
  navigateToDetail: (router: AppRouterInstance, params: { memberId: string }) =>
    router.push(buildUrl(CustomerManagement.path, params)),
  navigateToSearch: (router: AppRouterInstance, params: { searchKeyword: string }) =>
    router.push(buildUrl(CustomerManagement.path, params)),
};

// ================================================================
// B10 Service Management — 入参: serviceId, status
// ================================================================
export const ServiceManagement = {
  id: 'B10',
  path: '/servicemanagement',
  paramsMeta: {
    serviceId: {
      source_table: 'service',
      source_column: 'id',
      description: 'service 表的主键，用于指定编辑的服务记录',
    },
    status: {
      source_table: 'service',
      source_column: 'status',
      description: '服务状态枚举值过滤 (ACTIVE/INACTIVE)',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { serviceId: string; status: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        serviceId: sp.get('serviceId') || '',
        status: sp.get('status') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(ServiceManagement.path),
  navigateToEdit: (router: AppRouterInstance, params: { serviceId: string }) =>
    router.push(buildUrl(ServiceManagement.path, params)),
  navigateToByStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(ServiceManagement.path, params)),
};

// ================================================================
// B11 FAQ Management — 入参: category, status
// ================================================================
export const FaqManagement = {
  id: 'B11',
  path: '/faqmanagement',
  paramsMeta: {
    category: {
      source_table: 'faq',
      source_column: 'category',
      description: '常见问题分类枚举值过滤 (BOOKING/DOCUMENTS/PAYMENT/INSURANCE/AIRPORT_PICKUP)',
    },
    status: {
      source_table: 'faq',
      source_column: 'status',
      description: '常见问题发布状态枚举值过滤 (ACTIVE/INACTIVE)',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { category: string; status: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        category: sp.get('category') || '',
        status: sp.get('status') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(FaqManagement.path),
  navigateToByCategory: (router: AppRouterInstance, params: { category: string }) =>
    router.push(buildUrl(FaqManagement.path, params)),
  navigateToByStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(FaqManagement.path, params)),
};

// ================================================================
// B12 Testimonial Management — 入参: testimonialId, status
// ================================================================
export const TestimonialManagement = {
  id: 'B12',
  path: '/testimonialmanagement',
  paramsMeta: {
    testimonialId: {
      source_table: 'testimonial',
      source_column: 'id',
      description: 'testimonial 表的主键，用于指定编辑的客户评价记录',
    },
    status: {
      source_table: 'testimonial',
      source_column: 'status',
      description: '客户评价状态枚举值过滤 (ACTIVE/INACTIVE)',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { testimonialId: string; status: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        testimonialId: sp.get('testimonialId') || '',
        status: sp.get('status') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(TestimonialManagement.path),
  navigateToByStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(TestimonialManagement.path, params)),
  navigateToEdit: (router: AppRouterInstance, params: { testimonialId: string }) =>
    router.push(buildUrl(TestimonialManagement.path, params)),
};

// ================================================================
// B13 Blog Article Management — 入参: articleId, status, category
// ================================================================
export const BlogArticleManagement = {
  id: 'B13',
  path: '/blogarticlemanagement',
  paramsMeta: {
    articleId: {
      source_table: 'article',
      source_column: 'id',
      description: 'article 表的主键，用于指定编辑的博客文章记录',
    },
    status: {
      source_table: 'article',
      source_column: 'status',
      description: '文章发布状态枚举值过滤 (DRAFT/PUBLISHED)',
    },
    category: {
      source_table: 'article',
      source_column: 'category',
      description: '文章分类枚举值过滤',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { articleId: string; status: string; category: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        articleId: sp.get('articleId') || '',
        status: sp.get('status') || '',
        category: sp.get('category') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(BlogArticleManagement.path),
  navigateToEdit: (router: AppRouterInstance, params: { articleId: string }) =>
    router.push(buildUrl(BlogArticleManagement.path, params)),
  navigateToByStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(BlogArticleManagement.path, params)),
  navigateToByCategory: (router: AppRouterInstance, params: { category: string }) =>
    router.push(buildUrl(BlogArticleManagement.path, params)),
};

// ================================================================
// B14 Contact Inquiry Management — 入参: status, inquiryId
// ================================================================
export const ContactInquiryManagement = {
  id: 'B14',
  path: '/contactinquirymanagement',
  paramsMeta: {
    status: {
      source_table: 'contactinquiry',
      source_column: 'status',
      description: '留言状态枚举值过滤 (UNREAD/READ/ALL)',
    },
    inquiryId: {
      source_table: 'contactinquiry',
      source_column: 'id',
      description: 'contactinquiry 表的主键，用于直接打开特定联系留言详情',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { status: string; inquiryId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        status: sp.get('status') || '',
        inquiryId: sp.get('inquiryId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(ContactInquiryManagement.path),
  navigateToByStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(ContactInquiryManagement.path, params)),
  navigateToDetail: (router: AppRouterInstance, params: { inquiryId: string }) =>
    router.push(buildUrl(ContactInquiryManagement.path, params)),
};

// ================================================================
// B15 Admin Profile — 无入参
// ================================================================
export const AdminProfile = {
  id: 'B15',
  path: '/adminprofile',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AdminProfile.path)
};

// ================================================================
// end
// ================================================================

export const BackendRoutes = {
  AdminLogin,
  AdminRegister,
  AdminDashboard,
  CarManagement,
  CarCategoryManagement,
  LocationManagement,
  BookingManagement,
  BookingDetail,
  CustomerManagement,
  ServiceManagement,
  FaqManagement,
  TestimonialManagement,
  BlogArticleManagement,
  ContactInquiryManagement,
  AdminProfile,
};

export const PAGE_ID_MAP: Record<string, string> = {
  'B01': 'AdminLogin',
  'B02': 'AdminRegister',
  'B03': 'AdminDashboard',
  'B04': 'CarManagement',
  'B05': 'CarCategoryManagement',
  'B06': 'LocationManagement',
  'B07': 'BookingManagement',
  'B08': 'BookingDetail',
  'B09': 'CustomerManagement',
  'B10': 'ServiceManagement',
  'B11': 'FaqManagement',
  'B12': 'TestimonialManagement',
  'B13': 'BlogArticleManagement',
  'B14': 'ContactInquiryManagement',
  'B15': 'AdminProfile',
};

export const NAVIGATION_MAP: Record<string, string[]> = {
  'B01': ['B02', 'B03'],
  'B02': ['B01', 'B03'],
  'B03': ['B08', 'B14', 'B04', 'B07', 'B09'], // 包含 flowchart 定义及 KPI 卡片关联页面
  'B04': [],
  'B05': [],
  'B06': [],
  'B07': ['B08'],
  'B08': [],
  'B09': ['B08'],
  'B10': [],
  'B11': [],
  'B12': [],
  'B13': [],
  'B14': [],
  'B15': [],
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
