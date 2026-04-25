'use client';

import React, { useCallback } from 'react';
import type { ArticleCategory, ArticleContentBlock } from '@/frontend/actions/BlogDetail';
import { Skeleton } from '@/components/ui/skeleton';
import type { BlogDetailState, BlogDetailHandlers } from '@/frontend/hooks/useBlogDetail';
import EditableImg from "@/@base/EditableImg";
import { Clock, Share2, Twitter, Facebook, Link as LinkIcon, ArrowRight, Diamond } from 'lucide-react';
interface Props {
  state: BlogDetailState;
  handlers: BlogDetailHandlers;
}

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
export const BlogDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    isLoading,
    article,
    relatedArticles,
    formattedPublishDate
  } = state;
  const {
    handleBookVehicle,
    handleShareArticle,
    handleRelatedArticleClick
  } = handlers;
  const renderContentBlock = useCallback((block: ArticleContentBlock, index: number) => {
    if (block.type === 'heading') {
      const validLevel = Math.min(Math.max(block.level || 2, 1), 6);
      const HeadingTag = `h${validLevel}` as React.ElementType;
      const sizes: Record<number, string> = {
        1: 'text-4xl md:text-5xl font-extrabold uppercase',
        2: 'text-3xl md:text-4xl font-bold',
        3: 'text-2xl font-semibold',
        4: 'text-xl font-semibold',
        5: 'text-lg font-semibold',
        6: 'text-base font-semibold'
      };
      return <HeadingTag key={index} className={`font-header text-[#f5f5f5] tracking-tight mt-12 mb-6 ${sizes[validLevel]} break-words`} data-api-unique-id="blogdetailview-r2d0eb9ac4582c300-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
          {block.text}
        </HeadingTag>;
    }
    if (block.type === 'paragraph') {
      return <p key={index} className="font-body text-[#e0e0e0] text-base leading-relaxed mb-6 break-words" data-api-unique-id="blogdetailview-r34ef02e85deaac37-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
          {block.text}
        </p>;
    }
    if (block.type === 'list') {
      return <ul key={index} className="space-y-4 mb-8" data-api-unique-id="blogdetailview-rf15d136a5a42517c-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
          {block.items?.map((item, i) => <li key={i} className="flex items-start gap-4" data-api-unique-id="blogdetailview-r8eff437ca2986036-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              <Diamond className="size-3 text-[#d4af37] flex-shrink-0 mt-1.5 fill-current" data-api-unique-id="blogdetailview-rd126c55897a138ed-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
              <span className="font-body text-[#e0e0e0] text-base leading-relaxed flex-1 min-w-0 break-words" data-api-unique-id="blogdetailview-rec0d78a1308aaae5-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                {item}
              </span>
            </li>)}
        </ul>;
    }
    return <p key={index} className="font-body text-[#e0e0e0] text-base leading-relaxed mb-6" data-api-unique-id="blogdetailview-r17ce3bed0d94db88-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">{block.text}</p>;
  }, []);
  if (isLoading) {
    return <main className="min-h-screen bg-[#080808] w-full relative overflow-hidden" data-api-unique-id="blogdetailview-r94d8d1a4b76b34b1-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
        {/* Cinematic Grain Texture */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-50" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} data-api-unique-id="blogdetailview-r4edd127676a65896-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
        <section className="w-full bg-[#080808] relative overflow-hidden h-[80vh] min-h-[600px] flex items-end" data-api-unique-id="blogdetailview-r14193c821a9a450b-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
          <div className="container mx-auto px-8 py-24 relative z-10 space-y-6" data-api-unique-id="blogdetailview-rfeefca566e10f48b-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
            <Skeleton className="h-8 w-32 bg-[#1a1a1a] rounded-sm" data-api-unique-id="blogdetailview-r211d41bf3517caf9-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
            <Skeleton className="h-16 w-3/4 bg-[#1a1a1a]" data-api-unique-id="blogdetailview-r71db9990e7595d82-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
            <Skeleton className="h-6 w-48 bg-[#1a1a1a]" data-api-unique-id="blogdetailview-r0d966d42db52ef0a-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
          </div>
        </section>
        <section className="w-full bg-[#080808] relative overflow-hidden" data-api-unique-id="blogdetailview-rffcc1174c0ff149d-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
          <div className="container mx-auto px-8 py-20 flex gap-8" data-api-unique-id="blogdetailview-r0bde50ccbb0790da-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
            <div className="flex-1 space-y-6" data-api-unique-id="blogdetailview-r0e84d56827571094-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              <Skeleton className="h-24 w-full bg-[#111111]" data-api-unique-id="blogdetailview-rbe5048794b2799c6-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
              <Skeleton className="h-6 w-full bg-[#111111]" data-api-unique-id="blogdetailview-r2d646739f70b0952-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
              <Skeleton className="h-6 w-5/6 bg-[#111111]" data-api-unique-id="blogdetailview-r02316161a5e7e25e-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
              <Skeleton className="h-6 w-4/6 bg-[#111111]" data-api-unique-id="blogdetailview-rc5008cd036371fe8-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
            </div>
            <div className="w-[33%] hidden lg:block" data-api-unique-id="blogdetailview-r42c02e5661c369d0-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              <Skeleton className="h-64 w-full bg-[#111111] rounded-lg" data-api-unique-id="blogdetailview-re0bb6b2a6a2cbdb0-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
            </div>
          </div>
        </section>
      </main>;
  }
  if (!article) {
    return <main className="min-h-screen bg-[#080808] flex items-center justify-center w-full relative overflow-hidden text-center" data-api-unique-id="blogdetailview-r05844b2b1269ba45-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
        {/* Cinematic Grain Texture */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-50" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} data-api-unique-id="blogdetailview-rf527d2ea45c22f08-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
        <div className="container mx-auto px-8 py-20 space-y-6 flex flex-col items-center" data-api-unique-id="blogdetailview-r842bf7b04920c50e-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase text-[#f5f5f5] tracking-tight" data-api-unique-id="blogdetailview-re6264d98b1eedaac-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">Article Not Found</h2>
          <p className="font-body text-[#888888] text-base mb-8 max-w-[600px]" data-api-unique-id="blogdetailview-rf8d24a963364f284-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
            The article you are looking for does not exist or has been removed from our archives.
          </p>
          <button onClick={handleBookVehicle} className="inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] border-none rounded-sm px-8 py-4 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98]" data-api-unique-id="blogdetailview-r03c49c97c2ed8415-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
            Explore Fleet
          </button>
        </div>
      </main>;
  }
  return <main className="min-h-screen bg-[#080808] text-[#f5f5f5] selection:bg-[#d4af37] selection:text-[#080808] w-full relative" data-api-unique-id="blogdetailview-r6c63770003004b76-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
      {/* Cinematic Grain Texture (Global) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-[100]" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
    }} data-api-unique-id="blogdetailview-red8021632f5287fe-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />

      {/* Section 1: Cinematic Article Hero */}
      <section data-controller-name="Article Hero" className="w-full relative overflow-hidden h-[85vh] min-h-[600px] flex flex-col justify-end bg-[#080808]" data-api-unique-id="blogdetailview-r7f935b909f7ed7c1-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
        <div className="absolute inset-0 z-0" data-api-unique-id="blogdetailview-rf4ddf3d18124567b-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
          <EditableImg propKey="article-hero-bg" needLargeImage={true} description="Immersive luxury vehicle or scenic landscape photography spanning the screen, cinematic midnight lighting." keywords={article.featuredImageUrl} className="w-full h-full object-cover" data-api-unique-id="blogdetailview-r7e5c155465eb268e-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
          {/* Obsidian-to-transparent gradient rising from bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-transparent" data-api-unique-id="blogdetailview-r7115dfefd8152486-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
          {/* Razor-thin metallic edge highlight at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent" data-api-unique-id="blogdetailview-r0742bea53f964558-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
        </div>

        <div className="container mx-auto px-8 py-24 relative z-10 w-full" data-api-unique-id="blogdetailview-r06d856f7ec0af46b-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
          <div className="flex flex-col items-start gap-6 w-full" data-api-unique-id="blogdetailview-r025662a46c7c81d5-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
            {/* Category Badge */}
            <span className="inline-flex items-center justify-center font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] bg-[#0a0a0a99] backdrop-blur-[16px] border border-[#d4af37]/30 rounded-full px-4 py-1.5 shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] truncate max-w-full" data-api-unique-id="blogdetailview-r831a69c791c1ca6e-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              {CATEGORY_LABELS[article.category] || article.category}
            </span>
            
            {/* Article Title */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-[56px] leading-[1.1] font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_#00000099] line-clamp-3 w-full" data-api-unique-id="blogdetailview-rb243b0e9e8187062-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              {article.title}
            </h1>

            {/* Meta Information Bar */}
            <div className="flex items-center flex-wrap gap-4 font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888]" data-api-unique-id="blogdetailview-r4c7ab9f1576a08a2-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              <span className="truncate" data-api-unique-id="blogdetailview-r6801134075e75cf6-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">{formattedPublishDate}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] flex-shrink-0" data-api-unique-id="blogdetailview-r49516ba4d6d0df23-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
              <span className="flex items-center gap-2 truncate" data-api-unique-id="blogdetailview-rd57875abaad75c1f-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                <Clock className="size-4" data-api-unique-id="blogdetailview-r557f1a29106c6739-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
                {article.estimatedReadTime} MIN READ
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Editorial Content Architecture */}
      <section data-controller-name="Article Content" className="w-full bg-[#080808] relative overflow-hidden" data-api-unique-id="blogdetailview-rd5e8940bf2959034-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
        <div className="container mx-auto px-8 py-20" data-api-unique-id="blogdetailview-r5cf936e1daa10420-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start w-full" data-api-unique-id="blogdetailview-rb54cd85e3a22d6e3-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
            
            {/* Left Column (8/12 width) */}
            <div className="flex-1 w-full min-w-0 flex flex-col" data-api-unique-id="blogdetailview-r7d34428c35802953-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              {/* Excerpt Block */}
              {article.excerpt && <div className="mb-12 pb-12 border-b border-[#2a2a2a]" data-api-unique-id="blogdetailview-rd818f250beeff344-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                  <p className="font-body text-xl md:text-2xl leading-relaxed text-[#f5f5f5] font-medium break-words" data-api-unique-id="blogdetailview-rbfd3ea900048fdbb-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                    {article.excerpt}
                  </p>
                </div>}

              {/* Rich Text Body */}
              <article className="w-full flex flex-col min-w-0" data-api-unique-id="blogdetailview-rb0ee46a65df16389-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                {article.contentJson?.blocks?.map((block, index) => renderContentBlock(block, index))}
              </article>

              {/* Tags Row */}
              {article.tagsJson?.items && article.tagsJson.items.length > 0 && <div className="mt-16 pt-8 border-t border-[#2a2a2a] flex flex-wrap gap-3 w-full" data-api-unique-id="blogdetailview-r0ec2ce9b36b24d9f-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                  {article.tagsJson.items.map((tag, index) => <span key={index} className="inline-flex items-center justify-center font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] bg-[#111111] px-4 py-2 rounded-sm truncate max-w-full" data-api-unique-id="blogdetailview-r3b049b2493c424e8-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1" data-api-bind-info={`article.tagsJson.items-${index}-$item`} data-api-map-var-name='tag'>
                      {tag}
                    </span>)}
                </div>}
            </div>

            {/* Right Column (4/12 width) - Sticky Sidebar */}
            <aside className="w-full lg:w-[380px] flex-shrink-0 flex flex-col gap-8 lg:sticky lg:top-24" data-api-unique-id="blogdetailview-r81301c614e692c6a-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              {/* Quick Booking Glassmorphic Card */}
              <div className="bg-[#0a0a0a99] backdrop-blur-[24px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_24px_48px_-12px_#00000099] rounded-lg p-6 flex flex-col gap-6 relative overflow-hidden" data-api-unique-id="blogdetailview-r84eac833bfa16ede-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                {/* Subtle internal gradient highlight */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#d4af37]/10 to-transparent blur-2xl pointer-events-none" data-api-unique-id="blogdetailview-rb2b365e87ce8a5ab-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
                
                <h3 className="font-header text-xl font-bold tracking-tight text-[#f5f5f5] leading-snug line-clamp-3" data-api-unique-id="blogdetailview-r22a13ace5aa65e31-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                  Planning this route? Secure your premium ride.
                </h3>
                
                <button onClick={handleBookVehicle} className="w-full inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] border-none rounded-sm px-6 py-4 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98] group" data-api-unique-id="blogdetailview-r984bceae8cde178c-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                  View Fleet Availability
                  <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" data-api-unique-id="blogdetailview-r5c0b635b95d604b0-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
                </button>
              </div>

              {/* Share Article Module */}
              <div className="flex flex-col gap-4" data-api-unique-id="blogdetailview-rd91abe784cd0a284-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888]" data-api-unique-id="blogdetailview-rb9c1d3a88764be02-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                  Share Editorial
                </span>
                <div className="flex items-center gap-3" data-api-unique-id="blogdetailview-rf1e08104dc9ced22-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                  {[{
                  icon: Twitter,
                  label: 'Twitter'
                }, {
                  icon: Facebook,
                  label: 'Facebook'
                }, {
                  icon: LinkIcon,
                  label: 'Copy Link'
                }].map((item, index) => <button key={index} onClick={handleShareArticle} aria-label={item.label} className="size-12 rounded-full bg-[#111111] border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] hover:bg-[#1a1a1a] hover:border-[#888888]/30 hover:text-[#d4af37] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]" data-api-unique-id="blogdetailview-r3087b60aa7939af7-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1">
                      <item.icon className="size-4" strokeWidth={1.5} data-api-unique-id="blogdetailview-r5e2a69b7a8a55ef8-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1" data-api-bind-info={`list-${index}-icon`} data-api-map-var-name='item' />
                    </button>)}
                </div>
              </div>
            </aside>

          </div>
        </div>
      </section>

      {/* Section 3: The Grand Booking CTA Banner */}
      <section data-controller-name="Booking CTA Banner" className="w-full bg-[#080808] relative overflow-hidden" data-api-unique-id="blogdetailview-r380a31d2fdb2f5d7-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
        <div className="container mx-auto px-8 py-20" data-api-unique-id="blogdetailview-r79681fe1bbcbb890-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
          <div className="w-full bg-[#111111] rounded-lg shadow-[0_32px_64px_-16px_#000000cc] relative overflow-hidden flex flex-col md:flex-row items-center justify-between p-10 md:p-16 gap-8" data-api-unique-id="blogdetailview-ree7cf4d091605b71-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
            {/* Right edge glowing amber effect */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-[#d4af37]/20 via-[#d4af37]/5 to-transparent blur-3xl pointer-events-none mix-blend-screen" data-api-unique-id="blogdetailview-r0459213e2ea7abf0-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />
            
            {/* Left side pattern overlay */}
            <div className="absolute left-0 top-0 bottom-0 w-1/3 opacity-[0.06] pointer-events-none" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='1' cy='1' r='1' fill='%232a2a2a' fill-opacity='0.2'/%3E%3C/svg%3E")`
          }} data-api-unique-id="blogdetailview-ra7f98df96252254c-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" />

            <div className="flex flex-col gap-3 relative z-10 w-full md:w-auto flex-1 min-w-0" data-api-unique-id="blogdetailview-r1da934598fb9fa42-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              <h2 className="font-header text-3xl md:text-4xl font-bold tracking-tight text-[#f5f5f5] uppercase truncate w-full" data-api-unique-id="blogdetailview-r336682659deb52b2-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                Drive Morocco in Absolute Luxury.
              </h2>
              <p className="font-body text-[#e0e0e0] text-lg max-w-[500px] truncate w-full" data-api-unique-id="blogdetailview-ra31561768354c272-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                Turn this itinerary into reality with our premium fleet.
              </p>
            </div>

            <div className="relative z-10 flex-shrink-0 w-full md:w-auto" data-api-unique-id="blogdetailview-ra6610bfef0d1c44f-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              <button onClick={handleBookVehicle} className="w-full md:w-auto inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] border-none rounded-sm px-10 py-5 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98] shadow-[0_10px_15px_-3px_#000000b3]" data-api-unique-id="blogdetailview-rb513fee0e65ea591-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                Book Your Vehicle
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Related Editorial Insights */}
      {relatedArticles.length > 0 && <section data-controller-name="Related Articles" className="w-full bg-[#080808] relative overflow-hidden" data-api-unique-id="blogdetailview-r27d867d5a57b8070-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
          <div className="container mx-auto px-8 py-20" data-api-unique-id="blogdetailview-r7237f145e50120d4-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
            {/* Section Header */}
            <div className="mb-12 border-b border-[#2a2a2a] pb-6" data-api-unique-id="blogdetailview-r3fdd00afd4254780-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight uppercase text-[#f5f5f5]" data-api-unique-id="blogdetailview-r16f640ac38cc0da1-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
                Continue Exploring
              </h2>
            </div>
            
            {/* Article Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-api-unique-id="blogdetailview-r5ac9696dc3d8a840-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView">
              {relatedArticles.map((item, index) => <div key={item.id} onClick={() => handleRelatedArticleClick(item.slug)} className="group bg-[#111111] rounded-lg relative overflow-hidden shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col h-[420px]" data-api-unique-id="blogdetailview-r4ba09610dd28b462-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1">
                  {/* Image Block */}
                  <div className="h-1/2 w-full relative overflow-hidden bg-[#1a1a1a]" data-api-unique-id="blogdetailview-rb6372142225e22d9-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1">
                    <EditableImg propKey={`related-img-${item.id}`} keywords={item.featuredImageUrl} className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="blogdetailview-r192a17ef0df8ba5e-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1" />
                    {/* Charcoal velvet tint overlay for text contrast and premium feel */}
                    <div className="absolute inset-0 bg-[#080808]/20 mix-blend-multiply pointer-events-none" data-api-unique-id="blogdetailview-rce33a2a15210ee10-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1" />
                  </div>

                  {/* Data Block (Deep-space layering) */}
                  <div className="h-1/2 p-6 flex flex-col justify-between relative z-10 w-full min-w-0" data-api-unique-id="blogdetailview-rcbe33adce61ae989-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1">
                    <div className="space-y-4 w-full" data-api-unique-id="blogdetailview-r09320a2ef631aae6-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1">
                      <span className="inline-flex font-body text-[10px] font-semibold tracking-[0.2em] uppercase text-[#d4af37] truncate max-w-full" data-api-unique-id="blogdetailview-r7a60c537a9a9638f-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1">
                        {CATEGORY_LABELS[item.category] || item.category}
                      </span>
                      <h3 className="font-header text-xl font-bold tracking-tight text-[#f5f5f5] line-clamp-2 leading-snug w-full" data-api-unique-id="blogdetailview-r53ca4c5e68ab3ac3-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1" data-api-bind-info={`relatedArticles-${index}-title`} data-api-map-var-name='item'>
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] pt-4 border-t border-[#2a2a2a] w-full" data-api-unique-id="blogdetailview-r9e84e52c15da59cb-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1">
                      <span className="truncate flex-1 min-w-0 pr-4" data-api-unique-id="blogdetailview-r990b42497a5033c2-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1">{formatDateSafely(item.publishDate)}</span>
                      <span className="flex-shrink-0" data-api-unique-id="blogdetailview-rd9d595006e8c3f70-s1430006343" data-api-unique-page-name="src/frontend/components/BlogDetailView" data-api-in-loop="1" data-api-bind-info={`relatedArticles-${index}-estimatedReadTime`} data-api-map-var-name='item'>{item.estimatedReadTime} MIN</span>
                    </div>
                  </div>
                </div>)}
            </div>
          </div>
        </section>}
    </main>;
};