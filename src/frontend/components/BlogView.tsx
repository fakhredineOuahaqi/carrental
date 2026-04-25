'use client';

import React from 'react';
import type { BlogState, BlogHandlers } from '@/frontend/hooks/useBlog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import EditableImg from "@/@base/EditableImg";
import { ArrowRight, Calendar, Clock, ChevronLeft, ChevronRight, SearchX, Loader2 } from 'lucide-react';
interface Props {
  state: BlogState;
  handlers: BlogHandlers;
}
export const BlogView = ({
  state,
  handlers
}: Props) => {
  const {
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
    categoryLabels,
    categories
  } = state;
  const {
    handleCategoryClick,
    handleAllArticlesClick,
    handlePageChange,
    handleReadArticle,
    handleNewsletterChange,
    handleNewsletterSubmit
  } = handlers;
  return <main className="min-h-screen bg-[#080808] text-[#f5f5f5] font-body selection:bg-[#d4af37] selection:text-[#080808]" data-api-unique-id="blogview-rc606b029816f2f78-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
      
      {/* 1. Hero Section */}
      <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Blog Hero Section" data-api-unique-id="blogview-rb228688727ae6231-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
        <div className="absolute inset-0 z-0 pointer-events-none" data-api-unique-id="blogview-r0860a136aa373cf2-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
          <EditableImg propKey="blog-hero-bg" needLargeImage={true} description="Cinematic deep night Moroccan landscape, winding Atlas mountain road illuminated by premium car headlights in absolute luxury" keywords="Moroccan landscape night premium car winding road" className="w-full h-full object-cover object-center" data-api-unique-id="blogview-r68ee180f34e7af31-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
          {/* Obsidian Gradient Mask */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/90 via-[#080808]/70 to-[#080808] mix-blend-multiply" data-api-unique-id="blogview-r440af26cf23a6dea-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
          <div className="absolute inset-0 bg-[#080808]/60" data-api-unique-id="blogview-rf8c848a730c73894-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
          {/* Subtle Grain Texture */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")'
        }} data-api-unique-id="blogview-ra99458458df69ed4-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
        </div>

        <div className="container mx-auto px-8 py-24 min-h-[50vh] flex flex-col items-center justify-center relative z-10 text-center" data-api-unique-id="blogview-r93f91e65a408ebbd-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
          <div className="space-y-6 flex flex-col items-center w-full lg:w-2/3 xl:w-1/2" data-api-unique-id="blogview-ra7ee5a613df045cd-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
            <nav className="flex items-center space-x-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#f5f5f5]/60 mb-4 min-w-0 w-full justify-center" data-api-unique-id="blogview-r39f8e38f122c19c5-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
              <span className="truncate" data-api-unique-id="blogview-rbfba390ab58204f1-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">Home</span>
              <span className="shrink-0" data-api-unique-id="blogview-rb10c82f12f7e0224-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">&gt;</span>
              <span className="text-[#f5f5f5] truncate" data-api-unique-id="blogview-re2ee904156851d7d-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">The Morocco Journal</span>
            </nav>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] w-full truncate" data-api-unique-id="blogview-r3a1c3a8bc6c232e2-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
              THE MOROCCO JOURNAL
            </h1>
            
            <p className="font-body text-base md:text-lg text-[#f5f5f5]/80 leading-relaxed max-h-24 overflow-hidden line-clamp-3" data-api-unique-id="blogview-r9530f842a75c47f3-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
              Expert driving guides, premium travel itineraries, and exclusive insider knowledge for navigating Morocco in absolute luxury.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Category Navigation Bar */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Blog Category Navigation" data-api-unique-id="blogview-r63f121e91909087d-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_1px_0_0_#ffffff1a,inset_0_-1px_0_0_#ffffff1a] bg-[#111111]/40 backdrop-blur-md" data-api-unique-id="blogview-r9350702d27a7830d-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
        <div className="container mx-auto px-8 py-6 relative z-10" data-api-unique-id="blogview-ra48e59e49af72306-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4" data-api-unique-id="blogview-rf37bcd31e8c7731d-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
            <button onClick={handleAllArticlesClick} className={`relative inline-flex items-center justify-center font-body text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 px-4 py-3 shrink-0 rounded-sm
                ${currentCategory === '' ? 'text-[#d4af37] bg-[#d4af37]/10' : 'text-[#888888] hover:text-[#f5f5f5] hover:bg-[#1a1a1a]'}`} data-api-unique-id="blogview-r1926b4d331b7ccb2-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
              ALL ARTICLES
              {currentCategory === '' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#d4af37] shadow-[0_0_12px_#d4af3766]" data-api-unique-id="blogview-r6b005c5dab8ce68c-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />}
            </button>
            {categories.map((cat, index) => <button key={cat} onClick={() => handleCategoryClick(cat)} className={`relative inline-flex items-center justify-center font-body text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 px-4 py-3 shrink-0 rounded-sm
                  ${currentCategory === cat ? 'text-[#d4af37] bg-[#d4af37]/10' : 'text-[#888888] hover:text-[#f5f5f5] hover:bg-[#1a1a1a]'}`} data-api-unique-id="blogview-r3df7b4d9c7f0c73c-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">
                <span className="truncate max-w-[150px] sm:max-w-[200px]" data-api-unique-id="blogview-r68cc5ba25cc7348e-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">{categoryLabels[cat]}</span>
                {currentCategory === cat && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#d4af37] shadow-[0_0_12px_#d4af3766]" data-api-unique-id="blogview-r79ffebef97626500-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" />}
              </button>)}
          </div>
        </div>
      </section>

      {/* States Handling */}
      {isLoading && <section className="w-full bg-[#080808] relative overflow-hidden" data-api-unique-id="blogview-rad91737f402f7f48-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
          <div className="container mx-auto px-8 py-32 flex flex-col items-center justify-center space-y-6" data-api-unique-id="blogview-r08581f263f4e2805-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
            <Loader2 className="w-12 h-12 text-[#d4af37] animate-spin opacity-80" data-api-unique-id="blogview-rc9fb52b8e858d5ed-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
            <p className="font-body text-sm font-semibold tracking-[0.2em] uppercase text-[#888888]" data-api-unique-id="blogview-r606a649c246e715a-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">Curating the Journal...</p>
          </div>
        </section>}

      {isEmpty && !isLoading && <section className="w-full bg-[#080808] relative overflow-hidden" data-api-unique-id="blogview-ra9fdf856e570dfeb-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
          <div className="container mx-auto px-8 py-32 flex flex-col items-center justify-center text-center space-y-6" data-api-unique-id="blogview-r6b32b25b9d310acc-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
            <div className="w-20 h-20 rounded-full bg-[#111111] border border-[#2a2a2a] flex items-center justify-center mb-4 shadow-[0_24px_48px_-12px_#00000099]" data-api-unique-id="blogview-r00ff3113882d0670-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
               <SearchX className="w-8 h-8 text-[#888888]" data-api-unique-id="blogview-r08f3bfd7dc31fc69-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
            </div>
            <h2 className="font-header text-3xl font-bold text-[#f5f5f5] tracking-tight" data-api-unique-id="blogview-r57e29228037c7168-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">No Dispatch Found</h2>
            <p className="font-body text-[#888888] w-full md:w-1/2 lg:w-1/3 leading-relaxed" data-api-unique-id="blogview-rf422d2db64db67bf-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
              We could not locate any journal entries matching your exact criteria in this sector. Consider broadening your horizons or selecting a different route.
            </p>
            <button onClick={handleAllArticlesClick} className="mt-4 bg-[#1a1a1a] text-[#e0e0e0] border border-[#2a2a2a] rounded-sm px-8 py-4 font-body text-sm font-bold tracking-[0.1em] uppercase hover:bg-[#222222] transition-all duration-300" data-api-unique-id="blogview-r40ab86fa60fefbc7-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
              Return to All Dispatches
            </button>
          </div>
        </section>}

      {!isLoading && !isEmpty && <>
          {/* 3. Featured Article Section */}
          {featuredArticle && <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Featured Blog Article" data-api-unique-id="blogview-rccf8731a99737b22-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
              <div className="container mx-auto px-8 py-20" data-api-unique-id="blogview-ra77f979a4f7580e8-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                
                <div className="flex flex-col lg:flex-row w-full bg-[#111111] rounded-lg shadow-[0_32px_64px_-16px_#000000cc] relative overflow-hidden group" data-api-unique-id="blogview-r78156b4ff0796a88-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                  
                  {/* Media Left */}
                  <div className="w-full lg:w-1/2 relative aspect-video lg:aspect-auto overflow-hidden bg-[#0a0a0a]" data-api-unique-id="blogview-r5ecd2cebff513607-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#080808]/80 via-transparent to-[#080808]/20 lg:bg-gradient-to-r lg:from-transparent lg:to-[#111111] pointer-events-none" data-api-unique-id="blogview-r2f550703f542c8fd-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
                    <div className="w-full h-full transform group-hover:scale-[1.05] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="blogview-r58220e2266d6db2f-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                       <EditableImg propKey={`feat-img-${featuredArticle.article_id}`} keywords={featuredArticle.article_featuredImageUrl} className="w-full h-full object-cover" data-api-unique-id="blogview-r10231f468766409a-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
                    </div>
                  </div>

                  {/* Content Right */}
                  <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-20 shadow-[-20px_0_40px_-10px_rgba(17,17,17,1)] lg:shadow-none" data-api-unique-id="blogview-r87d62efbfedb00af-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                    
                    {/* Eyebrow Decor */}
                    <div className="flex items-center space-x-3 mb-8" data-api-unique-id="blogview-ra306321dfc27541b-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                       <div className="h-[1px] w-8 bg-[#d4af37]" data-api-unique-id="blogview-r9d1362030707bb20-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
                       <span className="font-body text-[10px] font-bold tracking-[0.3em] uppercase text-[#d4af37]" data-api-unique-id="blogview-r1438541a38fbe185-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">Latest Dispatch</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase mb-6 min-w-0" data-api-unique-id="blogview-re9286a13d24d2a6b-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                      <span className="text-[#d4af37] truncate shrink-0 max-w-[150px]" data-api-unique-id="blogview-r92a3e80f3d52fa2c-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">{categoryLabels[featuredArticle.article_category]}</span>
                      <span className="text-[#2a2a2a] shrink-0" data-api-unique-id="blogview-r02171ae9b3de788e-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">|</span>
                      <span className="text-[#888888] flex items-center shrink-0" data-api-unique-id="blogview-r6c1bbf4e85a3b6d4-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView"><Calendar className="w-3 h-3 mr-1.5" data-api-unique-id="blogview-raa01a82732f1ae62-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />{featuredArticle.article_publishDate}</span>
                      <span className="text-[#2a2a2a] shrink-0" data-api-unique-id="blogview-r10ddb9ac39491e6a-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">•</span>
                      <span className="text-[#888888] flex items-center shrink-0" data-api-unique-id="blogview-r82448542639c51a8-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView"><Clock className="w-3 h-3 mr-1.5" data-api-unique-id="blogview-r7e0bc0af710cfbb5-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />{featuredArticle.article_estimatedReadTime} MIN</span>
                    </div>

                    <h2 className="font-header text-3xl lg:text-4xl font-bold tracking-tight text-[#f5f5f5] mb-6 leading-[1.1] line-clamp-3" data-api-unique-id="blogview-r1c463d22e6c4e28a-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                      {featuredArticle.article_title}
                    </h2>

                    <p className="font-body text-[#888888] text-base leading-relaxed mb-8 line-clamp-3" data-api-unique-id="blogview-r5ee827915380e4f2-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                      {featuredArticle.article_excerpt}
                    </p>
                    
                    {featuredArticle.article_tagsJson?.items && featuredArticle.article_tagsJson.items.length > 0 && <div className="flex flex-wrap gap-2 mb-10 min-w-0" data-api-unique-id="blogview-r290c761db4c8ded3-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                        {featuredArticle.article_tagsJson.items.map((tag, index) => <span key={index} className="inline-flex items-center justify-center px-3 py-1 rounded-sm border border-[#2a2a2a] text-[10px] font-semibold tracking-[0.1em] uppercase text-[#888888] bg-[#0a0a0a]/50 truncate max-w-[120px]" data-api-unique-id="blogview-r08671ce77904d8c4-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" data-api-bind-info={`featuredArticle.article_tagsJson.items-${index}-$item`} data-api-map-var-name='tag'>
                            {tag}
                          </span>)}
                      </div>}
                    
                    <div className="mt-auto pt-4" data-api-unique-id="blogview-rffdcc7cd76d5357d-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                      <button onClick={() => handleReadArticle(featuredArticle.article_slug)} className="inline-flex items-center justify-center font-body text-xs md:text-sm font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] rounded-sm px-8 py-4 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:-translate-y-0.5 active:translate-y-0 shrink-0" data-api-unique-id="blogview-rc261bc02f7b2c769-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                        Read Full Story
                        <ArrowRight className="ml-2 w-4 h-4" data-api-unique-id="blogview-r39430b7da162e271-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            </section>}

          {/* 4. Article Grid Section */}
          {articleList.length > 0 && <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Blog Article Grid" data-api-unique-id="blogview-rd04cc23246f6a646-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
              <div className="container mx-auto px-8 py-20" data-api-unique-id="blogview-rdbdb144b45e2b80b-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full" data-api-unique-id="blogview-r08a07d90a276c0a6-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                  
                  {articleList.map((article, index) => <article key={article.article_id} className="bg-[#111111] rounded-lg flex flex-col h-[480px] shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden group relative" data-api-unique-id="blogview-r416c45ff519885bf-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">
                      {/* Top Highlight Edge */}
                      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#ffffff1a] to-transparent z-20 pointer-events-none" data-api-unique-id="blogview-r7a5271de41d00b4d-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" />

                      {/* Upper Block: Media */}
                      <div className="relative aspect-video w-full overflow-hidden shrink-0 bg-[#0a0a0a]" data-api-unique-id="blogview-rf3bd46bdaa1639e5-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">
                        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#111111] to-transparent pointer-events-none" data-api-unique-id="blogview-r8f8ddc06242c1133-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" />
                        
                        <div className="absolute top-4 right-4 z-20" data-api-unique-id="blogview-rd8850f8ebf173844-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">
                           <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-sm bg-[#080808]/80 backdrop-blur-md text-[10px] font-semibold tracking-[0.2em] uppercase text-[#d4af37] shadow-lg border border-[#ffffff0d] truncate max-w-[120px]" data-api-unique-id="blogview-r1a352410ff405006-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">
                              {categoryLabels[article.article_category]}
                           </span>
                        </div>

                        <div className="w-full h-full transform group-hover:scale-[1.08] group-hover:-translate-y-1 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="blogview-rf9a4e870a1e1fc5c-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">
                           <EditableImg propKey={`grid-img-${article.article_id}`} keywords={article.article_featuredImageUrl} className="w-full h-full object-cover" data-api-unique-id="blogview-r561c4bb54f4cde5f-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" />
                        </div>
                      </div>

                      {/* Lower Block: Content */}
                      <div className="p-6 md:p-8 flex flex-col flex-1 min-h-0 relative z-10" data-api-unique-id="blogview-r0fd77cda1feb301a-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">
                        <div className="flex items-center space-x-3 text-[10px] font-semibold tracking-[0.15em] uppercase text-[#888888] mb-4 shrink-0 min-w-0" data-api-unique-id="blogview-rda132d31cee8b04d-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">
                          <span className="flex items-center shrink-0" data-api-unique-id="blogview-rceb0d56e448727c7-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" data-api-bind-info={`articleList-${index}-article_publishDate`} data-api-map-var-name='article'><Calendar className="w-3 h-3 mr-1.5 opacity-70" data-api-unique-id="blogview-r4b4ca210a356ef00-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" />{article.article_publishDate}</span>
                          <span className="text-[#2a2a2a] shrink-0" data-api-unique-id="blogview-r7694c2ac5b3dd7a7-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">•</span>
                          <span className="flex items-center shrink-0" data-api-unique-id="blogview-r169c3f15a74bc0f1-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" data-api-bind-info={`articleList-${index}-article_estimatedReadTime`} data-api-map-var-name='article'><Clock className="w-3 h-3 mr-1.5 opacity-70" data-api-unique-id="blogview-rab50870058db6b8d-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" />{article.article_estimatedReadTime} MIN</span>
                        </div>

                        <h3 className="font-header text-xl font-bold text-[#f5f5f5] mb-3 leading-tight line-clamp-2 shrink-0 transition-colors group-hover:text-[#d4af37]" data-api-unique-id="blogview-r4ffff35679cbfab6-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" data-api-bind-info={`articleList-${index}-article_title`} data-api-map-var-name='article'>
                          {article.article_title}
                        </h3>

                        <p className="font-body text-sm text-[#888888] line-clamp-3 mb-6 flex-1" data-api-unique-id="blogview-rb81ead6f9b6435f7-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" data-api-bind-info={`articleList-${index}-article_excerpt`} data-api-map-var-name='article'>
                          {article.article_excerpt}
                        </p>

                        <div className="mt-auto pt-4 border-t border-[#2a2a2a]/40 shrink-0" data-api-unique-id="blogview-rc52b752acee2a997-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">
                          <button onClick={() => handleReadArticle(article.article_slug)} className="inline-flex items-center text-xs font-bold tracking-[0.1em] uppercase text-[#d4af37] hover:text-[#b8860b] transition-colors w-full group/btn" data-api-unique-id="blogview-r7e97d8ffd30179ee-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1">
                            Read Article
                            <ArrowRight className="ml-2 w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" data-api-unique-id="blogview-rcc5088d2b684b673-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" />
                          </button>
                        </div>
                      </div>

                    </article>)}

                </div>
              </div>
            </section>}

          {/* 5. Pagination Section */}
          {totalArticles > 0 && totalPages > 1 && <section className="w-full bg-[#080808] relative overflow-hidden pt-4 pb-20" data-controller-name="Blog Pagination Controls" data-api-unique-id="blogview-rbc2ff812f4df441b-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
              <div className="container mx-auto px-8 flex justify-center" data-api-unique-id="blogview-r6e524acfbf3c26af-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                <nav className="flex items-center space-x-2 md:space-x-4 bg-[#111111] p-2 rounded-lg shadow-[0_10px_15px_-3px_#000000b3] border border-[#2a2a2a]/30" data-api-unique-id="blogview-r038c6848a1b76987-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                  
                  <button disabled={currentPage <= 1} onClick={() => handlePageChange(currentPage - 1)} className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-sm text-[#888888] hover:text-[#f5f5f5] hover:bg-[#1a1a1a] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#888888] transition-all" data-api-unique-id="blogview-r878f99e8140937b7-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                    <ChevronLeft className="w-5 h-5" data-api-unique-id="blogview-r3fa033b5dd9bc859-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
                    <span className="sr-only" data-api-unique-id="blogview-rc86e8d4334b40873-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">Previous</span>
                  </button>
                  
                  <div className="flex items-center space-x-1" data-api-unique-id="blogview-rdead196e1261e55a-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                    {paginationPages.map((p, index) => <button key={p} onClick={() => handlePageChange(p)} className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-sm font-body text-sm font-bold transition-all duration-300
                          ${currentPage === p ? 'bg-[#d4af37] text-[#080808] shadow-[0_0_15px_-3px_#d4af3766]' : 'text-[#888888] hover:text-[#f5f5f5] hover:bg-[#1a1a1a]'}`} data-api-unique-id="blogview-rdbcbcbf305a8a362-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" data-api-in-loop="1" data-api-bind-info={`paginationPages-${index}-$item`} data-api-map-var-name='p'>
                        {p}
                      </button>)}
                  </div>

                  <button disabled={currentPage >= totalPages} onClick={() => handlePageChange(currentPage + 1)} className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-sm text-[#888888] hover:text-[#f5f5f5] hover:bg-[#1a1a1a] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#888888] transition-all" data-api-unique-id="blogview-r8e44c4bf0776169b-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                    <ChevronRight className="w-5 h-5" data-api-unique-id="blogview-ra9799a81b64687be-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
                    <span className="sr-only" data-api-unique-id="blogview-r81fea16a7e6e369c-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">Next</span>
                  </button>

                </nav>
              </div>
            </section>}
        </>}

      {/* 6. Premium Newsletter/Conversion Block */}
      <section className="w-full bg-[#080808] relative overflow-hidden pt-10 pb-24" data-controller-name="Newsletter Subscription Form" data-api-unique-id="blogview-r2351f4e2f5a0553d-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
        <div className="container mx-auto px-8" data-api-unique-id="blogview-r590f113a622c8b35-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
          <div className="w-full bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_#000000cc] rounded-lg p-10 lg:p-16 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden" data-api-unique-id="blogview-r57b99e2eb5aa9d18-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
            
            {/* Subtle Brushed Texture inside the panel */}
            <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none" data-api-unique-id="blogview-r58e3486c31889221-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" data-api-unique-id="blogview-rfb1461a35d8e2d33-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                <defs data-api-unique-id="blogview-r0dfcded4f8c6370f-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                  <pattern id="brushed-pattern" width="4" height="4" patternUnits="userSpaceOnUse" data-api-unique-id="blogview-r5957982f6df031e7-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                    <rect width="4" height="4" fill="#fff" fillOpacity="0.05" data-api-unique-id="blogview-ra958ca2a1c68f5b0-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#brushed-pattern)" data-api-unique-id="blogview-reacd0d6fa77e931c-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
              </svg>
            </div>

            <div className="w-full lg:w-1/2 flex flex-col relative z-10 text-center lg:text-left space-y-4" data-api-unique-id="blogview-r98b65e7bc405e4c2-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
               <div className="flex items-center justify-center lg:justify-start space-x-3 mb-2" data-api-unique-id="blogview-r56ac403402e0ae48-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                 <div className="size-2 rounded-full bg-[#d4af37] shadow-[0_0_8px_#d4af37]" data-api-unique-id="blogview-rc4f41d1e93ad80a0-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
                 <span className="font-body text-[10px] font-bold tracking-[0.3em] uppercase text-[#888888]" data-api-unique-id="blogview-r291c49022e8b5813-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">Exclusive Access</span>
               </div>
               <h2 className="font-header text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#f5f5f5] leading-tight w-full truncate" data-api-unique-id="blogview-r75a425d9685d95ca-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                 Unlock the Open Road.
               </h2>
               <p className="font-body text-base text-[#888888] leading-relaxed max-w-xl mx-auto lg:mx-0" data-api-unique-id="blogview-rc3095f087233aa69-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                 Subscribe for exclusive fleet updates, tailored Moroccan itineraries, and private booking privileges delivered directly to your inbox.
               </p>
            </div>

            <div className="w-full lg:w-1/2 relative z-10" data-api-unique-id="blogview-ra18a8a563cbd3a89-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
              <form onSubmit={e => {
              e.preventDefault();
              handleNewsletterSubmit();
            }} className="flex flex-col sm:flex-row items-center w-full gap-4 sm:gap-0" data-api-unique-id="blogview-re13869bca214ea66-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                <div className="relative w-full flex-1" data-api-unique-id="blogview-r92a59eff3647a660-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                  <Input type="email" placeholder="Enter your email address" value={newsletterEmail} onChange={handleNewsletterChange} disabled={isSubscribing} className="w-full bg-[#080808]/80 border-0 border-b-2 border-[#2a2a2a] focus-visible:border-[#d4af37] rounded-none px-6 py-6 h-16 text-[#f5f5f5] placeholder:text-[#888888] placeholder:uppercase placeholder:text-xs placeholder:tracking-[0.1em] font-body text-base transition-all duration-300 focus-visible:ring-0 shadow-none disabled:opacity-50" data-api-unique-id="blogview-rc003793cd70236df-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />
                </div>
                <button type="submit" disabled={isSubscribing || !newsletterEmail} className="w-full sm:w-auto h-16 bg-transparent text-[#d4af37] border-0 border-b-2 border-[#2a2a2a] sm:border-l-0 sm:border-b-2 hover:border-[#d4af37] hover:text-[#b8860b] px-8 flex items-center justify-center font-body text-xs font-bold tracking-[0.1em] uppercase transition-all duration-300 disabled:opacity-50 disabled:hover:text-[#d4af37] disabled:hover:border-[#2a2a2a] group shrink-0" data-api-unique-id="blogview-r66512c77b8b8a422-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView">
                  {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                  {!isSubscribing && <ArrowRight className="ml-3 w-4 h-4 transform group-hover:translate-x-1 transition-transform" data-api-unique-id="blogview-rfc617ddba0452ef7-s2518876939" data-api-unique-page-name="src/frontend/components/BlogView" />}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </main>;
};