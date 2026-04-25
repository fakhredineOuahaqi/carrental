'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

import { Blog, BlogDetail } from '@/frontend/route-params';
import type { ArticleCategory, BlogArticleItem } from '@/frontend/actions/Blog';
import { getFeaturedArticle, getArticleList, subscribeNewsletter } from '@/frontend/actions/Blog';

// ===== 枚举映射 =====
const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  DRIVING_GUIDE: 'DRIVING GUIDE',
  AIRPORT_RENTAL: 'AIRPORT RENTAL',
  ROAD_TRIP: 'ROAD TRIP',
  TRAVEL_TIPS: 'TRAVEL TIPS',
  BUSINESS_TRAVEL: 'BUSINESS TRAVEL',
};

const CATEGORIES: ArticleCategory[] = [
  'DRIVING_GUIDE',
  'AIRPORT_RENTAL',
  'ROAD_TRIP',
  'TRAVEL_TIPS',
  'BUSINESS_TRAVEL'
];

const PAGE_SIZE = 6;

// Export States
export interface BlogState {
  /** 是否正在加载文章数据 */
  isLoading: boolean;
  /** 精选文章对象 */
  featuredArticle: BlogArticleItem | null;
  /** 文章列表数组 */
  articleList: BlogArticleItem[];
  /** 文章总条数 */
  totalArticles: number;
  /** 订阅邮件输入框值 */
  newsletterEmail: string;
  /** 是否正在执行订阅请求 */
  isSubscribing: boolean;
  /** 当前选中的分类 */
  currentCategory: ArticleCategory | '';
  /** 当前页码 */
  currentPage: number;
  /** 总页数 */
  totalPages: number;
  /** 分页器显示的页码数组 */
  paginationPages: number[];
  /** 列表是否为空 */
  isEmpty: boolean;
  /** 分类名称枚举映射 */
  categoryLabels: Record<ArticleCategory, string>;
  /** 分类列表 */
  categories: ArticleCategory[];
}

// Export Handlers
export interface BlogHandlers {
  /** 点击分类按钮时触发 */
  handleCategoryClick: (cat: ArticleCategory) => void;
  /** 点击“全部文章”按钮时触发 */
  handleAllArticlesClick: () => void;
  /** 切换页码时触发 */
  handlePageChange: (p: number) => void;
  /** 点击阅读全文或卡片时触发 */
  handleReadArticle: (slug: string) => void;
  /** 订阅邮箱输入框变更时触发 */
  handleNewsletterChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 提交订阅表单时触发 */
  handleNewsletterSubmit: () => Promise<void>;
}

export function useBlog(): {
  state: BlogState
  handlers: BlogHandlers
} {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ===== 页面入参 =====
  const { category: spCategory, page: spPage } = Blog.getParams(searchParams);
  const currentCategory = spCategory as ArticleCategory | '';
  const currentPage = spPage ? parseInt(spPage, 10) : 1;

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true);
  const [featuredArticle, setFeaturedArticle] = useState<BlogArticleItem | null>(null);
  const [articleList, setArticleList] = useState<BlogArticleItem[]>([]);
  const [totalArticles, setTotalArticles] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  // ===== 计算属性 =====
  const totalPages = Math.max(1, Math.ceil(totalArticles / PAGE_SIZE));

  const paginationPages = useMemo(() => {
    const pages: number[] = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }, [totalPages]);

  const isEmpty = !isLoading && !featuredArticle && articleList.length === 0;

  // ===== Data Fetching =====
  const fetchPageData = useCallback(async () => {
    setIsLoading(true);
    try {
      const activeCategory = currentCategory ? currentCategory : undefined;

      const featuredData = await getFeaturedArticle({ category: activeCategory });
      setFeaturedArticle(featuredData.article);

      const listData = await getArticleList({
        category: activeCategory,
        page: currentPage,
        page_size: PAGE_SIZE,
        exclude_article_id: featuredData.article?.article_id
      });
      setArticleList(listData.list);
      setTotalArticles(listData.total);

    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load articles');
    } finally {
      setIsLoading(false);
    }
  }, [currentCategory, currentPage]);

  useEffect(() => {
    fetchPageData();
  }, [fetchPageData]);

  // ===== Handlers =====
  const handleCategoryClick = (cat: ArticleCategory) => {
    if (currentCategory === cat) {
      Blog.navigateToDefault(router);
    } else {
      Blog.navigateWithCategory(router, { category: cat });
    }
  };

  const handleAllArticlesClick = () => {
    Blog.navigateToDefault(router);
  };

  const handlePageChange = (p: number) => {
    Blog.navigateWithPage(router, { page: p.toString() });
  };

  const handleReadArticle = (slug: string) => {
    BlogDetail.navigateWithSlug(router, { slug });
  };

  const handleNewsletterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewsletterEmail(e.target.value);
  };

  const handleNewsletterSubmit = async () => {
    if (!newsletterEmail) {
      toast.error('Please enter an email address');
      return;
    }
    setIsSubscribing(true);
    try {
      await subscribeNewsletter({ email: newsletterEmail });
      toast.success('Subscribed successfully!');
      setNewsletterEmail('');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Subscription failed');
    } finally {
      setIsSubscribing(false);
    }
  };

  return {
    state: {
      isLoading,
      featuredArticle,
      articleList,
      totalArticles,
      newsletterEmail,
      isSubscribing,
      currentCategory,
      currentPage,
      totalPages,
      paginationPages,
      isEmpty,
      categoryLabels: CATEGORY_LABELS,
      categories: CATEGORIES,
    },
    handlers: {
      handleCategoryClick,
      handleAllArticlesClick,
      handlePageChange,
      handleReadArticle,
      handleNewsletterChange,
      handleNewsletterSubmit,
    }
  };
}
