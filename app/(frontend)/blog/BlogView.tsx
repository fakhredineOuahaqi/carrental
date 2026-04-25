'use client'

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

export const BlogView = ({ state, handlers }: Props) => {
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
    categories,
  } = state;

  const {
    handleCategoryClick,
    handleAllArticlesClick,
    handlePageChange,
    handleReadArticle,
    handleNewsletterChange,
    handleNewsletterSubmit,
  } = handlers;

  return (
    <main className="min-h-screen bg-[#080808] text-[#f5f5f5] font-body selection:bg-[#d4af37] selection:text-[#080808]">
      
      {/* 1. Hero Section */}
      <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Blog Hero Section">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <EditableImg 
            propKey="blog-hero-bg" 
            needLargeImage={true} 
            description="Cinematic deep night Moroccan landscape, winding Atlas mountain road illuminated by premium car headlights in absolute luxury" 
            keywords="Moroccan landscape night premium car winding road" 
            className="w-full h-full object-cover object-center"
          />
          {/* Obsidian Gradient Mask */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/90 via-[#080808]/70 to-[#080808] mix-blend-multiply" />
          <div className="absolute inset-0 bg-[#080808]/60" />
          {/* Subtle Grain Texture */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
        </div>

        <div className="container mx-auto px-8 py-24 min-h-[50vh] flex flex-col items-center justify-center relative z-10 text-center">
          <div className="space-y-6 flex flex-col items-center w-full lg:w-2/3 xl:w-1/2">
            <nav className="flex items-center space-x-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#f5f5f5]/60 mb-4 min-w-0 w-full justify-center">
              <span className="truncate">Home</span>
              <span className="shrink-0">&gt;</span>
              <span className="text-[#f5f5f5] truncate">The Morocco Journal</span>
            </nav>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] w-full truncate">
              THE MOROCCO JOURNAL
            </h1>
            
            <p className="font-body text-base md:text-lg text-[#f5f5f5]/80 leading-relaxed max-h-24 overflow-hidden line-clamp-3">
              Expert driving guides, premium travel itineraries, and exclusive insider knowledge for navigating Morocco in absolute luxury.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Category Navigation Bar */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Blog Category Navigation">
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_1px_0_0_#ffffff1a,inset_0_-1px_0_0_#ffffff1a] bg-[#111111]/40 backdrop-blur-md" />
        <div className="container mx-auto px-8 py-6 relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
            <button
              onClick={handleAllArticlesClick}
              className={`relative inline-flex items-center justify-center font-body text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 px-4 py-3 shrink-0 rounded-sm
                ${currentCategory === '' 
                  ? 'text-[#d4af37] bg-[#d4af37]/10' 
                  : 'text-[#888888] hover:text-[#f5f5f5] hover:bg-[#1a1a1a]'
                }`}
            >
              ALL ARTICLES
              {currentCategory === '' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#d4af37] shadow-[0_0_12px_#d4af3766]" />
              )}
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`relative inline-flex items-center justify-center font-body text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 px-4 py-3 shrink-0 rounded-sm
                  ${currentCategory === cat 
                    ? 'text-[#d4af37] bg-[#d4af37]/10' 
                    : 'text-[#888888] hover:text-[#f5f5f5] hover:bg-[#1a1a1a]'
                  }`}
              >
                <span className="truncate max-w-[150px] sm:max-w-[200px]">{categoryLabels[cat]}</span>
                {currentCategory === cat && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#d4af37] shadow-[0_0_12px_#d4af3766]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* States Handling */}
      {isLoading && (
        <section className="w-full bg-[#080808] relative overflow-hidden">
          <div className="container mx-auto px-8 py-32 flex flex-col items-center justify-center space-y-6">
            <Loader2 className="w-12 h-12 text-[#d4af37] animate-spin opacity-80" />
            <p className="font-body text-sm font-semibold tracking-[0.2em] uppercase text-[#888888]">Curating the Journal...</p>
          </div>
        </section>
      )}

      {isEmpty && !isLoading && (
        <section className="w-full bg-[#080808] relative overflow-hidden">
          <div className="container mx-auto px-8 py-32 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-[#111111] border border-[#2a2a2a] flex items-center justify-center mb-4 shadow-[0_24px_48px_-12px_#00000099]">
               <SearchX className="w-8 h-8 text-[#888888]" />
            </div>
            <h2 className="font-header text-3xl font-bold text-[#f5f5f5] tracking-tight">No Dispatch Found</h2>
            <p className="font-body text-[#888888] w-full md:w-1/2 lg:w-1/3 leading-relaxed">
              We could not locate any journal entries matching your exact criteria in this sector. Consider broadening your horizons or selecting a different route.
            </p>
            <button 
              onClick={handleAllArticlesClick}
              className="mt-4 bg-[#1a1a1a] text-[#e0e0e0] border border-[#2a2a2a] rounded-sm px-8 py-4 font-body text-sm font-bold tracking-[0.1em] uppercase hover:bg-[#222222] transition-all duration-300"
            >
              Return to All Dispatches
            </button>
          </div>
        </section>
      )}

      {!isLoading && !isEmpty && (
        <>
          {/* 3. Featured Article Section */}
          {featuredArticle && (
            <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Featured Blog Article">
              <div className="container mx-auto px-8 py-20">
                
                <div className="flex flex-col lg:flex-row w-full bg-[#111111] rounded-lg shadow-[0_32px_64px_-16px_#000000cc] relative overflow-hidden group">
                  
                  {/* Media Left */}
                  <div className="w-full lg:w-1/2 relative aspect-video lg:aspect-auto overflow-hidden bg-[#0a0a0a]">
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#080808]/80 via-transparent to-[#080808]/20 lg:bg-gradient-to-r lg:from-transparent lg:to-[#111111] pointer-events-none" />
                    <div className="w-full h-full transform group-hover:scale-[1.05] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]">
                       <EditableImg 
                          propKey={`feat-img-${featuredArticle.article_id}`}
                          keywords={featuredArticle.article_featuredImageUrl}
                          className="w-full h-full object-cover"
                       />
                    </div>
                  </div>

                  {/* Content Right */}
                  <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-20 shadow-[-20px_0_40px_-10px_rgba(17,17,17,1)] lg:shadow-none">
                    
                    {/* Eyebrow Decor */}
                    <div className="flex items-center space-x-3 mb-8">
                       <div className="h-[1px] w-8 bg-[#d4af37]" />
                       <span className="font-body text-[10px] font-bold tracking-[0.3em] uppercase text-[#d4af37]">Latest Dispatch</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase mb-6 min-w-0">
                      <span className="text-[#d4af37] truncate shrink-0 max-w-[150px]">{categoryLabels[featuredArticle.article_category]}</span>
                      <span className="text-[#2a2a2a] shrink-0">|</span>
                      <span className="text-[#888888] flex items-center shrink-0"><Calendar className="w-3 h-3 mr-1.5" />{featuredArticle.article_publishDate}</span>
                      <span className="text-[#2a2a2a] shrink-0">•</span>
                      <span className="text-[#888888] flex items-center shrink-0"><Clock className="w-3 h-3 mr-1.5" />{featuredArticle.article_estimatedReadTime} MIN</span>
                    </div>

                    <h2 className="font-header text-3xl lg:text-4xl font-bold tracking-tight text-[#f5f5f5] mb-6 leading-[1.1] line-clamp-3">
                      {featuredArticle.article_title}
                    </h2>

                    <p className="font-body text-[#888888] text-base leading-relaxed mb-8 line-clamp-3">
                      {featuredArticle.article_excerpt}
                    </p>
                    
                    {featuredArticle.article_tagsJson?.items && featuredArticle.article_tagsJson.items.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-10 min-w-0">
                        {featuredArticle.article_tagsJson.items.map((tag, idx) => (
                          <span key={idx} className="inline-flex items-center justify-center px-3 py-1 rounded-sm border border-[#2a2a2a] text-[10px] font-semibold tracking-[0.1em] uppercase text-[#888888] bg-[#0a0a0a]/50 truncate max-w-[120px]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <div className="mt-auto pt-4">
                      <button 
                        onClick={() => handleReadArticle(featuredArticle.article_slug)}
                        className="inline-flex items-center justify-center font-body text-xs md:text-sm font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] rounded-sm px-8 py-4 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:-translate-y-0.5 active:translate-y-0 shrink-0"
                      >
                        Read Full Story
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            </section>
          )}

          {/* 4. Article Grid Section */}
          {articleList.length > 0 && (
            <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Blog Article Grid">
              <div className="container mx-auto px-8 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                  
                  {articleList.map(article => (
                    <article 
                      key={article.article_id}
                      className="bg-[#111111] rounded-lg flex flex-col h-[480px] shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden group relative"
                    >
                      {/* Top Highlight Edge */}
                      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#ffffff1a] to-transparent z-20 pointer-events-none" />

                      {/* Upper Block: Media */}
                      <div className="relative aspect-video w-full overflow-hidden shrink-0 bg-[#0a0a0a]">
                        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#111111] to-transparent pointer-events-none" />
                        
                        <div className="absolute top-4 right-4 z-20">
                           <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-sm bg-[#080808]/80 backdrop-blur-md text-[10px] font-semibold tracking-[0.2em] uppercase text-[#d4af37] shadow-lg border border-[#ffffff0d] truncate max-w-[120px]">
                              {categoryLabels[article.article_category]}
                           </span>
                        </div>

                        <div className="w-full h-full transform group-hover:scale-[1.08] group-hover:-translate-y-1 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                           <EditableImg 
                              propKey={`grid-img-${article.article_id}`}
                              keywords={article.article_featuredImageUrl}
                              className="w-full h-full object-cover"
                           />
                        </div>
                      </div>

                      {/* Lower Block: Content */}
                      <div className="p-6 md:p-8 flex flex-col flex-1 min-h-0 relative z-10">
                        <div className="flex items-center space-x-3 text-[10px] font-semibold tracking-[0.15em] uppercase text-[#888888] mb-4 shrink-0 min-w-0">
                          <span className="flex items-center shrink-0"><Calendar className="w-3 h-3 mr-1.5 opacity-70" />{article.article_publishDate}</span>
                          <span className="text-[#2a2a2a] shrink-0">•</span>
                          <span className="flex items-center shrink-0"><Clock className="w-3 h-3 mr-1.5 opacity-70" />{article.article_estimatedReadTime} MIN</span>
                        </div>

                        <h3 className="font-header text-xl font-bold text-[#f5f5f5] mb-3 leading-tight line-clamp-2 shrink-0 transition-colors group-hover:text-[#d4af37]">
                          {article.article_title}
                        </h3>

                        <p className="font-body text-sm text-[#888888] line-clamp-3 mb-6 flex-1">
                          {article.article_excerpt}
                        </p>

                        <div className="mt-auto pt-4 border-t border-[#2a2a2a]/40 shrink-0">
                          <button 
                            onClick={() => handleReadArticle(article.article_slug)}
                            className="inline-flex items-center text-xs font-bold tracking-[0.1em] uppercase text-[#d4af37] hover:text-[#b8860b] transition-colors w-full group/btn"
                          >
                            Read Article
                            <ArrowRight className="ml-2 w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </div>

                    </article>
                  ))}

                </div>
              </div>
            </section>
          )}

          {/* 5. Pagination Section */}
          {totalArticles > 0 && totalPages > 1 && (
            <section className="w-full bg-[#080808] relative overflow-hidden pt-4 pb-20" data-controller-name="Blog Pagination Controls">
              <div className="container mx-auto px-8 flex justify-center">
                <nav className="flex items-center space-x-2 md:space-x-4 bg-[#111111] p-2 rounded-lg shadow-[0_10px_15px_-3px_#000000b3] border border-[#2a2a2a]/30">
                  
                  <button 
                    disabled={currentPage <= 1} 
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-sm text-[#888888] hover:text-[#f5f5f5] hover:bg-[#1a1a1a] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#888888] transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    <span className="sr-only">Previous</span>
                  </button>
                  
                  <div className="flex items-center space-x-1">
                    {paginationPages.map(p => (
                      <button 
                        key={p} 
                        onClick={() => handlePageChange(p)}
                        className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-sm font-body text-sm font-bold transition-all duration-300
                          ${currentPage === p 
                            ? 'bg-[#d4af37] text-[#080808] shadow-[0_0_15px_-3px_#d4af3766]' 
                            : 'text-[#888888] hover:text-[#f5f5f5] hover:bg-[#1a1a1a]'
                          }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>

                  <button 
                    disabled={currentPage >= totalPages} 
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-sm text-[#888888] hover:text-[#f5f5f5] hover:bg-[#1a1a1a] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#888888] transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                    <span className="sr-only">Next</span>
                  </button>

                </nav>
              </div>
            </section>
          )}
        </>
      )}

      {/* 6. Premium Newsletter/Conversion Block */}
      <section className="w-full bg-[#080808] relative overflow-hidden pt-10 pb-24" data-controller-name="Newsletter Subscription Form">
        <div className="container mx-auto px-8">
          <div className="w-full bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_#000000cc] rounded-lg p-10 lg:p-16 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden">
            
            {/* Subtle Brushed Texture inside the panel */}
            <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="brushed-pattern" width="4" height="4" patternUnits="userSpaceOnUse">
                    <rect width="4" height="4" fill="#fff" fillOpacity="0.05" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#brushed-pattern)" />
              </svg>
            </div>

            <div className="w-full lg:w-1/2 flex flex-col relative z-10 text-center lg:text-left space-y-4">
               <div className="flex items-center justify-center lg:justify-start space-x-3 mb-2">
                 <div className="size-2 rounded-full bg-[#d4af37] shadow-[0_0_8px_#d4af37]" />
                 <span className="font-body text-[10px] font-bold tracking-[0.3em] uppercase text-[#888888]">Exclusive Access</span>
               </div>
               <h2 className="font-header text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#f5f5f5] leading-tight w-full truncate">
                 Unlock the Open Road.
               </h2>
               <p className="font-body text-base text-[#888888] leading-relaxed max-w-xl mx-auto lg:mx-0">
                 Subscribe for exclusive fleet updates, tailored Moroccan itineraries, and private booking privileges delivered directly to your inbox.
               </p>
            </div>

            <div className="w-full lg:w-1/2 relative z-10">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleNewsletterSubmit(); }}
                className="flex flex-col sm:flex-row items-center w-full gap-4 sm:gap-0"
              >
                <div className="relative w-full flex-1">
                  <Input 
                    type="email" 
                    placeholder="Enter your email address" 
                    value={newsletterEmail}
                    onChange={handleNewsletterChange}
                    disabled={isSubscribing}
                    className="w-full bg-[#080808]/80 border-0 border-b-2 border-[#2a2a2a] focus-visible:border-[#d4af37] rounded-none px-6 py-6 h-16 text-[#f5f5f5] placeholder:text-[#888888] placeholder:uppercase placeholder:text-xs placeholder:tracking-[0.1em] font-body text-base transition-all duration-300 focus-visible:ring-0 shadow-none disabled:opacity-50"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={isSubscribing || !newsletterEmail}
                  className="w-full sm:w-auto h-16 bg-transparent text-[#d4af37] border-0 border-b-2 border-[#2a2a2a] sm:border-l-0 sm:border-b-2 hover:border-[#d4af37] hover:text-[#b8860b] px-8 flex items-center justify-center font-body text-xs font-bold tracking-[0.1em] uppercase transition-all duration-300 disabled:opacity-50 disabled:hover:text-[#d4af37] disabled:hover:border-[#2a2a2a] group shrink-0"
                >
                  {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                  {!isSubscribing && <ArrowRight className="ml-3 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
