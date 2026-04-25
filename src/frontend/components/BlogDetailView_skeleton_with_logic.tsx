'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { BlogDetail, Fleet } from '@/frontend/route-params';
import { getArticleDetail, getRelatedArticles } from '@/frontend/actions/BlogDetail';
import type { ArticleDetail, RelatedArticleItem, ArticleCategory, ArticleContentBlock } from '@/frontend/actions/BlogDetail';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

// ===== Enums Mapping =====
const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  DRIVING_GUIDE: 'Driving Guide',
  AIRPORT_RENTAL: 'Airport Rental',
  ROAD_TRIP: 'Road Trip',
  TRAVEL_TIPS: 'Travel Tips',
  BUSINESS_TRAVEL: 'Business Travel'
};

// ===== Utility =====
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const formatDateSafely = (isoString: string | null): string => {
  if (!isoString) return '';
  const datePart = isoString.split('T')[0];
  if (!datePart) return '';
  const [year, month, day] = datePart.split('-');
  if (!year || !month || !day) return '';
  const monthIdx = parseInt(month, 10) - 1;
  const monthStr = MONTHS[monthIdx] || month;
  const dayNum = parseInt(day, 10);
  return `${monthStr} ${dayNum}, ${year}`;
};
export default function BlogDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    slug
  } = BlogDetail.getParams(searchParams);

  // ===== State =====
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [article, setArticle] = useState<ArticleDetail | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<RelatedArticleItem[]>([]);

  // ===== Handlers =====
  const fetchData = useCallback(async (currentSlug: string) => {
    try {
      setIsLoading(true);
      const detailResult = await getArticleDetail({
        slug: currentSlug
      });
      setArticle(detailResult.article);
      const relatedResult = await getRelatedArticles({
        currentSlug,
        take: 3
      });
      setRelatedArticles(relatedResult.list);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to load article detail');
      setArticle(null);
    } finally {
      setIsLoading(false);
    }
  }, []);
  const handleBookVehicle = useCallback(() => {
    Fleet.navigateToDefault(router);
  }, [router]);
  const handleShareArticle = useCallback(() => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => toast.success('Link copied to clipboard')).catch(() => toast.error('Failed to copy link'));
    }
  }, []);
  const handleRelatedArticleClick = useCallback((targetSlug: string) => {
    BlogDetail.navigateWithSlug(router, {
      slug: targetSlug
    });
  }, [router]);

  // ===== Effects =====
  useEffect(() => {
    if (slug) {
      fetchData(slug);
    } else {
      setIsLoading(false);
    }
  }, [slug, fetchData]);

  // ===== Render Helpers =====
  const formattedPublishDate = useMemo(() => {
    return formatDateSafely(article?.publishDate ?? null);
  }, [article?.publishDate]);
  const renderContentBlock = useCallback((block: ArticleContentBlock, index: number) => {
    if (block.type === 'heading') {
      const validLevel = Math.min(Math.max(block.level || 2, 1), 6);
      const HeadingTag = `h${validLevel}` as React.ElementType;
      return <HeadingTag key={index} data-api-unique-id='blogdetailview-skeleton-with-logic-r1a86132316fadb76-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>{block.text}</HeadingTag>;
    }
    if (block.type === 'paragraph') {
      return <p key={index} data-api-unique-id='blogdetailview-skeleton-with-logic-rcdb24966fdf8849b-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>{block.text}</p>;
    }
    if (block.type === 'list') {
      const ListTag = block.style === 'ordered' ? 'ol' : 'ul';
      return <ListTag key={index} data-api-unique-id='blogdetailview-skeleton-with-logic-re9aab1613f1aa161-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
          {block.items?.map((item, i) => <li key={i} data-api-unique-id='blogdetailview-skeleton-with-logic-r415378b2f06916f1-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>{item}</li>)}
        </ListTag>;
    }
    return <p key={index} data-api-unique-id='blogdetailview-skeleton-with-logic-re97fe53ff3e811ab-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>{block.text}</p>;
  }, []);

  // ===== Render =====
  if (isLoading) {
    return <main data-api-unique-id='blogdetailview-skeleton-with-logic-r00c55552fb4e5d21-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
        <section data-api-unique-id='blogdetailview-skeleton-with-logic-re8cd7b2583eeec40-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
          <Skeleton data-api-unique-id='blogdetailview-skeleton-with-logic-r980cfb944b524af6-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' />
          <Skeleton data-api-unique-id='blogdetailview-skeleton-with-logic-r8f161d5bf9bf4957-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' />
          <Skeleton data-api-unique-id='blogdetailview-skeleton-with-logic-rac239366f06ced5e-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' />
        </section>
        <section data-api-unique-id='blogdetailview-skeleton-with-logic-rf372a7e8f2588452-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
          <Skeleton data-api-unique-id='blogdetailview-skeleton-with-logic-r43233f1ffdc35b73-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' />
          <Skeleton data-api-unique-id='blogdetailview-skeleton-with-logic-rd387ec1e0dba16a6-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' />
          <Skeleton data-api-unique-id='blogdetailview-skeleton-with-logic-rd634bfb62f134549-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' />
        </section>
      </main>;
  }
  if (!article) {
    return <main data-api-unique-id='blogdetailview-skeleton-with-logic-r317745d5be8d488b-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
        <section data-api-unique-id='blogdetailview-skeleton-with-logic-r68b9bcd0a4254a6b-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
          <h2 data-api-unique-id='blogdetailview-skeleton-with-logic-rb7992541b1769887-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>Article Not Found</h2>
          <p data-api-unique-id='blogdetailview-skeleton-with-logic-r3f0100434b95933c-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>The article you are looking for does not exist or has been removed.</p>
          <Button onClick={() => Fleet.navigateToDefault(router)} variant="default" data-api-unique-id='blogdetailview-skeleton-with-logic-rde1da1b7fcbd7001-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
            Explore Vehicles
          </Button>
        </section>
      </main>;
  }
  return <main data-api-unique-id='blogdetailview-skeleton-with-logic-rb4389d355b4d9d94-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
      {/* Section 1: Cinematic Article Hero */}
      <section data-api-unique-id='blogdetailview-skeleton-with-logic-ra166e0bfe5aad084-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
        <div data-api-unique-id='blogdetailview-skeleton-with-logic-rcedb3c1334bea100-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
          <img src={article.featuredImageUrl} alt={article.title} data-api-unique-id='blogdetailview-skeleton-with-logic-r02d04783ef9dff87-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' />
        </div>
        <header data-api-unique-id='blogdetailview-skeleton-with-logic-r10b9accdcfa52106-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
          <Badge variant="outline" data-api-unique-id='blogdetailview-skeleton-with-logic-r59ebd1cc3b35e61d-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
            {CATEGORY_LABELS[article.category] || article.category}
          </Badge>
          <h1 data-api-unique-id='blogdetailview-skeleton-with-logic-r54e5f06591015b2a-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>{article.title}</h1>
          <div data-api-unique-id='blogdetailview-skeleton-with-logic-r347070082be6254f-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
            <span data-api-unique-id='blogdetailview-skeleton-with-logic-rce87ccadf7ad411c-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>{formattedPublishDate}</span>
            <Separator orientation="vertical" data-api-unique-id='blogdetailview-skeleton-with-logic-r3d59e6f95ecfb684-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' />
            <span data-api-unique-id='blogdetailview-skeleton-with-logic-r95ed67f47d59b3aa-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>{article.estimatedReadTime} MIN READ</span>
          </div>
        </header>
      </section>

      {/* Section 2: Editorial Content Architecture */}
      <section data-api-unique-id='blogdetailview-skeleton-with-logic-rdad9ea036fa50069-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
        <div data-api-unique-id='blogdetailview-skeleton-with-logic-rd7d8706ccfb6ee1c-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
          {/* Left Column: Content */}
          <article data-api-unique-id='blogdetailview-skeleton-with-logic-rddc2022fcf3b79b5-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
            <section data-api-unique-id='blogdetailview-skeleton-with-logic-rbf63db8d5bcc6dfa-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
              <p data-api-unique-id='blogdetailview-skeleton-with-logic-rc7ed28843fe059b7-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>{article.excerpt}</p>
              <Separator orientation="horizontal" data-api-unique-id='blogdetailview-skeleton-with-logic-r54dc06749c9766f7-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' />
            </section>
            
            <section data-api-unique-id='blogdetailview-skeleton-with-logic-r040747a81d449234-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
              {article.contentJson?.blocks?.map((block, index) => renderContentBlock(block, index))}
            </section>

            {article.tagsJson?.items && article.tagsJson.items.length > 0 && <footer data-api-unique-id='blogdetailview-skeleton-with-logic-r0b9a274b4813fe85-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
                {article.tagsJson.items.map((tag, index) => <Badge key={index} variant="secondary" data-api-unique-id='blogdetailview-skeleton-with-logic-rfafafdae9f40f015-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`article.tagsJson.items-${index}-$item`} data-api-map-var-name='tag'>{tag}</Badge>)}
              </footer>}
          </article>

          {/* Right Column: Sticky Sidebar */}
          <aside data-api-unique-id='blogdetailview-skeleton-with-logic-rcb7a5c1fbaeb79d6-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
            <Card data-api-unique-id='blogdetailview-skeleton-with-logic-rb7724470b18af8c5-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='blogdetailview-skeleton-with-logic-r84fcf0b5b8e23c91-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
                <h3 data-api-unique-id='blogdetailview-skeleton-with-logic-r1ccea17362133327-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>Planning this route? Secure your premium ride.</h3>
              </CardHeader>
              <CardContent data-api-unique-id='blogdetailview-skeleton-with-logic-r0ea020e1bbaa9c91-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
                <Button onClick={handleBookVehicle} variant="default" size="lg" data-api-unique-id='blogdetailview-skeleton-with-logic-rad2b3b3cc1db7041-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
                  View Fleet
                </Button>
              </CardContent>
            </Card>

            <div data-api-unique-id='blogdetailview-skeleton-with-logic-r63e9a48ce7e13df0-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
              <Button onClick={handleShareArticle} variant="outline" size="sm" data-api-unique-id='blogdetailview-skeleton-with-logic-r38f2f550f53a67cc-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
                Share Article
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {/* Section 3: The Grand Booking CTA Banner */}
      <section data-api-unique-id='blogdetailview-skeleton-with-logic-r6ea21d8a0a6496b1-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
        <Card data-api-unique-id='blogdetailview-skeleton-with-logic-r8f681ef898f28ea5-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
          <CardContent data-api-unique-id='blogdetailview-skeleton-with-logic-r74a383c0626c4bcc-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='blogdetailview-skeleton-with-logic-rb3bc891157eb1066-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>Drive Morocco in Absolute Luxury.</h2>
            <p data-api-unique-id='blogdetailview-skeleton-with-logic-red42476ab6c0e5ad-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>Turn this itinerary into reality with our premium fleet.</p>
          </CardContent>
          <CardFooter data-api-unique-id='blogdetailview-skeleton-with-logic-r9c199fd59a737394-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
            <Button onClick={handleBookVehicle} variant="default" size="lg" data-api-unique-id='blogdetailview-skeleton-with-logic-r494814d84a705a3b-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
              Book Your Vehicle
            </Button>
          </CardFooter>
        </Card>
      </section>

      {/* Section 4: Related Editorial Insights */}
      {relatedArticles.length > 0 && <section data-api-unique-id='blogdetailview-skeleton-with-logic-rf4551f430a3c9fa3-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
          <header data-api-unique-id='blogdetailview-skeleton-with-logic-r0c49e9089129402b-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='blogdetailview-skeleton-with-logic-r56f9109b0f743ad2-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>Continue Exploring</h2>
            <Separator orientation="horizontal" data-api-unique-id='blogdetailview-skeleton-with-logic-rbb6f3e8a4d35c2b3-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' />
          </header>
          
          <div data-api-unique-id='blogdetailview-skeleton-with-logic-r709b4dbcb09d83d4-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic'>
            {relatedArticles.map((item, index) => <Card key={item.id} onClick={() => handleRelatedArticleClick(item.slug)} data-api-unique-id='blogdetailview-skeleton-with-logic-rfaf9c4eeed5b9aa7-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' data-api-in-loop='1'>
                <CardHeader data-api-unique-id='blogdetailview-skeleton-with-logic-rbaaaf83b0ac5509c-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' data-api-in-loop='1'>
                  <img src={item.featuredImageUrl} alt={item.title} data-api-unique-id='blogdetailview-skeleton-with-logic-r87c71a13cc4aae86-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' data-api-in-loop='1' />
                </CardHeader>
                <CardContent data-api-unique-id='blogdetailview-skeleton-with-logic-r8dc45c97b718d894-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' data-api-in-loop='1'>
                  <Badge variant="outline" data-api-unique-id='blogdetailview-skeleton-with-logic-re2345b1bd106e39d-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' data-api-in-loop='1'>
                    {CATEGORY_LABELS[item.category] || item.category}
                  </Badge>
                  <h3 data-api-unique-id='blogdetailview-skeleton-with-logic-r9a2ee167cf29fcd0-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`relatedArticles-${index}-title`} data-api-map-var-name='item'>{item.title}</h3>
                </CardContent>
                <CardFooter data-api-unique-id='blogdetailview-skeleton-with-logic-r599400ad9efc5c2e-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' data-api-in-loop='1'>
                  <span data-api-unique-id='blogdetailview-skeleton-with-logic-rc4984fcb84275e3d-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' data-api-in-loop='1'>{formatDateSafely(item.publishDate)}</span>
                  <Separator orientation="vertical" data-api-unique-id='blogdetailview-skeleton-with-logic-r46202874627ffc25-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' data-api-in-loop='1' />
                  <span data-api-unique-id='blogdetailview-skeleton-with-logic-r0bbbd9b10fca531d-s3445075682' data-api-unique-page-name='src/frontend/components/BlogDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`relatedArticles-${index}-estimatedReadTime`} data-api-map-var-name='item'>{item.estimatedReadTime} MIN</span>
                </CardFooter>
              </Card>)}
          </div>
        </section>}
    </main>;
}