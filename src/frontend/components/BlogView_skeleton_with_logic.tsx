'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { Blog, BlogDetail } from '@/frontend/route-params';
import type { ArticleCategory, BlogArticleItem } from '@/frontend/actions/Blog';
import { getFeaturedArticle, getArticleList, subscribeNewsletter } from '@/frontend/actions/Blog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

// ===== 枚举映射 =====
const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  DRIVING_GUIDE: 'DRIVING GUIDE',
  AIRPORT_RENTAL: 'AIRPORT RENTAL',
  ROAD_TRIP: 'ROAD TRIP',
  TRAVEL_TIPS: 'TRAVEL TIPS',
  BUSINESS_TRAVEL: 'BUSINESS TRAVEL'
};
const CATEGORIES: ArticleCategory[] = ['DRIVING_GUIDE', 'AIRPORT_RENTAL', 'ROAD_TRIP', 'TRAVEL_TIPS', 'BUSINESS_TRAVEL'];
const PAGE_SIZE = 6;
export default function BlogPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ===== 页面入参 =====
  const {
    category: spCategory,
    page: spPage
  } = Blog.getParams(searchParams);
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
      const featuredData = await getFeaturedArticle({
        category: activeCategory
      });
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
      Blog.navigateWithCategory(router, {
        category: cat
      });
    }
  };
  const handleAllArticlesClick = () => {
    Blog.navigateToDefault(router);
  };
  const handlePageChange = (p: number) => {
    Blog.navigateWithPage(router, {
      page: p.toString()
    });
  };
  const handleReadArticle = (slug: string) => {
    BlogDetail.navigateWithSlug(router, {
      slug
    });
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
      await subscribeNewsletter({
        email: newsletterEmail
      });
      toast.success('Subscribed successfully!');
      setNewsletterEmail('');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Subscription failed');
    } finally {
      setIsSubscribing(false);
    }
  };

  // ===== Render =====
  return <main data-api-unique-id='blogview-skeleton-with-logic-r72ea9b4c77998822-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
      {/* 1. Hero Section */}
      <section data-api-unique-id='blogview-skeleton-with-logic-r87e5c64e68254a4d-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
        <p data-api-unique-id='blogview-skeleton-with-logic-r92b80004c5648fe8-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>Home &gt; The Morocco Journal</p>
        <h1 data-api-unique-id='blogview-skeleton-with-logic-re1d89644e8457233-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>THE MOROCCO JOURNAL</h1>
        <p data-api-unique-id='blogview-skeleton-with-logic-re076cdabe4efea71-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>Expert driving guides, premium travel itineraries, and exclusive insider knowledge for navigating Morocco in absolute luxury.</p>
      </section>

      {/* 2. Category Navigation Bar */}
      <nav data-api-unique-id='blogview-skeleton-with-logic-rc0a65abde56ce222-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
        <Button variant={currentCategory === '' ? 'default' : 'outline'} onClick={handleAllArticlesClick} data-api-unique-id='blogview-skeleton-with-logic-r228e6d72dfa66857-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
          ALL ARTICLES
        </Button>
        {CATEGORIES.map((cat, index) => <Button key={cat} variant={currentCategory === cat ? 'default' : 'outline'} onClick={() => handleCategoryClick(cat)} data-api-unique-id='blogview-skeleton-with-logic-r5a653ee7bb4c0e7a-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1'>
            {CATEGORY_LABELS[cat]}
          </Button>)}
      </nav>

      <Separator data-api-unique-id='blogview-skeleton-with-logic-r32549b6f7acf2c9b-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' />

      {/* Loading State */}
      {isLoading && <section data-api-unique-id='blogview-skeleton-with-logic-r3c2e8c0f8a3fae6a-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
          <p data-api-unique-id='blogview-skeleton-with-logic-r4abcf768a8a4eb6d-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>Loading journal entries...</p>
        </section>}

      {/* Empty State */}
      {isEmpty && <section data-api-unique-id='blogview-skeleton-with-logic-r953db3bc7fe03051-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
          <h2 data-api-unique-id='blogview-skeleton-with-logic-r4baacaa4210eed96-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>No articles found</h2>
          <p data-api-unique-id='blogview-skeleton-with-logic-rbcf580c5d9920e4b-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>We could not find any journal entries matching your criteria. Please check back later or select a different category.</p>
        </section>}

      {/* Data State */}
      {!isLoading && !isEmpty && <>
          {/* 3. Featured Article Section */}
          {featuredArticle && <section data-api-unique-id='blogview-skeleton-with-logic-rb7961f5db3dfa9a1-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
              <div data-api-unique-id='blogview-skeleton-with-logic-r436d67f401973159-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
                <img src={featuredArticle.article_featuredImageUrl} alt={featuredArticle.article_title} data-api-unique-id='blogview-skeleton-with-logic-r8c4cd02d43a6f7c7-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' />
              </div>
              <div data-api-unique-id='blogview-skeleton-with-logic-rf67d5f15e3fccc13-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
                <p data-api-unique-id='blogview-skeleton-with-logic-r2355853c06f03bfd-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
                  <span data-api-unique-id='blogview-skeleton-with-logic-rc08817c1e4f5a19e-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>{CATEGORY_LABELS[featuredArticle.article_category]}</span> | 
                  <span data-api-unique-id='blogview-skeleton-with-logic-rb8477aaadc7331ba-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'> {featuredArticle.article_publishDate} </span>
                  • {featuredArticle.article_estimatedReadTime} Min Read
                </p>
                <h2 data-api-unique-id='blogview-skeleton-with-logic-r22f8d09e644d3378-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>{featuredArticle.article_title}</h2>
                <p data-api-unique-id='blogview-skeleton-with-logic-r2ba2ccce2d8e710c-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>{featuredArticle.article_excerpt}</p>
                
                {featuredArticle.article_tagsJson?.items && featuredArticle.article_tagsJson.items.length > 0 && <div data-api-unique-id='blogview-skeleton-with-logic-rce43a90b6eaa9292-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
                    {featuredArticle.article_tagsJson.items.map((tag, index) => <Badge key={index} variant="outline" data-api-unique-id='blogview-skeleton-with-logic-r31af7334318aa338-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`featuredArticle.article_tagsJson.items-${index}-$item`} data-api-map-var-name='tag'>{tag}</Badge>)}
                  </div>}
                
                <Button onClick={() => handleReadArticle(featuredArticle.article_slug)} data-api-unique-id='blogview-skeleton-with-logic-r9816b0bd6a03f034-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
                  READ FULL STORY
                </Button>
              </div>
            </section>}

          {/* 4. Article Grid Section */}
          {articleList.length > 0 && <section data-api-unique-id='blogview-skeleton-with-logic-r09b61387ebf0eb08-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
              <div data-api-unique-id='blogview-skeleton-with-logic-r63319269f74022c2-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
                {articleList.map((article, index) => <Card key={article.article_id} data-api-unique-id='blogview-skeleton-with-logic-rf7b6cba1ccb34a56-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1'>
                    <CardHeader data-api-unique-id='blogview-skeleton-with-logic-rc1674ea398d1341b-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1'>
                      <img src={article.article_featuredImageUrl} alt={article.article_title} data-api-unique-id='blogview-skeleton-with-logic-r6d31ef73c8d5220d-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1' />
                      <Badge data-api-unique-id='blogview-skeleton-with-logic-r22e39a83267eba0f-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1'>{CATEGORY_LABELS[article.article_category]}</Badge>
                    </CardHeader>
                    <CardContent data-api-unique-id='blogview-skeleton-with-logic-r4b6b25fad58c6e1f-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1'>
                      <p data-api-unique-id='blogview-skeleton-with-logic-r17697e9ef065a194-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`articleList-${index}-article_publishDate`} data-api-map-var-name='article'>
                        {article.article_publishDate} • {article.article_estimatedReadTime} Min Read
                      </p>
                      <h3 data-api-unique-id='blogview-skeleton-with-logic-ra52b9a171ca3af2c-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`articleList-${index}-article_title`} data-api-map-var-name='article'>{article.article_title}</h3>
                      <p data-api-unique-id='blogview-skeleton-with-logic-r47188f1b3622a18e-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`articleList-${index}-article_excerpt`} data-api-map-var-name='article'>{article.article_excerpt}</p>
                    </CardContent>
                    <CardFooter data-api-unique-id='blogview-skeleton-with-logic-r2939ae8ab6a2e0d6-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="link" onClick={() => handleReadArticle(article.article_slug)} data-api-unique-id='blogview-skeleton-with-logic-r61c09dcf3c149da0-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1'>
                        Read Article &rarr;
                      </Button>
                    </CardFooter>
                  </Card>)}
              </div>
            </section>}

          {/* 5. Pagination Section */}
          {totalArticles > 0 && <nav data-api-unique-id='blogview-skeleton-with-logic-r02e3f1bc3b904b3d-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
              <Button variant="outline" disabled={currentPage <= 1} onClick={() => handlePageChange(currentPage - 1)} data-api-unique-id='blogview-skeleton-with-logic-rb4fbb68726b18202-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
                Previous
              </Button>
              
              <div data-api-unique-id='blogview-skeleton-with-logic-r59f8ee5106273eee-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
                {paginationPages.map((p, index) => <Button key={p} variant={currentPage === p ? 'default' : 'ghost'} onClick={() => handlePageChange(p)} data-api-unique-id='blogview-skeleton-with-logic-r6d2d8abe21f9e3a3-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`paginationPages-${index}-$item`} data-api-map-var-name='p'>
                    {p}
                  </Button>)}
              </div>

              <Button variant="outline" disabled={currentPage >= totalPages} onClick={() => handlePageChange(currentPage + 1)} data-api-unique-id='blogview-skeleton-with-logic-re6459b44be4910c5-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
                Next
              </Button>
            </nav>}
        </>}

      {/* 6. Premium Newsletter/Conversion Block */}
      <section data-api-unique-id='blogview-skeleton-with-logic-r2d396d41fcfdc1a6-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
        <div data-api-unique-id='blogview-skeleton-with-logic-r36bf3a8745efbb2d-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
          <h2 data-api-unique-id='blogview-skeleton-with-logic-r3d472c7fdfdd2fa9-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>Unlock the Open Road.</h2>
          <p data-api-unique-id='blogview-skeleton-with-logic-r6e014fd8e3a9607a-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>Subscribe for exclusive fleet updates, tailored Moroccan itineraries, and private booking privileges.</p>
        </div>
        <div data-api-unique-id='blogview-skeleton-with-logic-rffe6abc75cfb2da7-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
          <Input type="email" placeholder="Enter your email" value={newsletterEmail} onChange={handleNewsletterChange} disabled={isSubscribing} data-api-unique-id='blogview-skeleton-with-logic-r03aa086ce5d6990e-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic' />
          <Button onClick={handleNewsletterSubmit} disabled={isSubscribing} data-api-unique-id='blogview-skeleton-with-logic-r67fc0a397ac6fe5f-s2089400305' data-api-unique-page-name='src/frontend/components/BlogView_skeleton_with_logic'>
            {isSubscribing ? 'SUBSCRIBING...' : 'SUBSCRIBE'}
          </Button>
        </div>
      </section>

    </main>;
}