'use client'

import React, { useCallback } from 'react'
import type { 
  ArticleCategory,
  ArticleContentBlock
} from '@/frontend/actions/BlogDetail'
import { Skeleton } from '@/components/ui/skeleton'
import type { BlogDetailState, BlogDetailHandlers } from '@/frontend/hooks/useBlogDetail'
import EditableImg from "@/@base/EditableImg"
import { 
  Clock, 
  Share2, 
  Twitter, 
  Facebook, 
  Link as LinkIcon, 
  ArrowRight,
  Diamond
} from 'lucide-react'

interface Props {
  state: BlogDetailState
  handlers: BlogDetailHandlers
}

// ===== Enums Mapping =====
const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  DRIVING_GUIDE: 'Driving Guide',
  AIRPORT_RENTAL: 'Airport Rental',
  ROAD_TRIP: 'Road Trip',
  TRAVEL_TIPS: 'Travel Tips',
  BUSINESS_TRAVEL: 'Business Travel',
}

// ===== Utility =====
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

const formatDateSafely = (isoString: string | null): string => {
  if (!isoString) return ''
  const datePart = isoString.split('T')[0]
  if (!datePart) return ''
  const [year, month, day] = datePart.split('-')
  if (!year || !month || !day) return ''
  const monthIdx = parseInt(month, 10) - 1
  const monthStr = MONTHS[monthIdx] || month
  const dayNum = parseInt(day, 10)
  return `${monthStr} ${dayNum}, ${year}`
}

export const BlogDetailView = ({ state, handlers }: Props) => {
  const { isLoading, article, relatedArticles, formattedPublishDate } = state
  const { handleBookVehicle, handleShareArticle, handleRelatedArticleClick } = handlers

  const renderContentBlock = useCallback((block: ArticleContentBlock, index: number) => {
    if (block.type === 'heading') {
      const validLevel = Math.min(Math.max(block.level || 2, 1), 6)
      const HeadingTag = `h${validLevel}` as React.ElementType
      
      const sizes: Record<number, string> = {
        1: 'text-4xl md:text-5xl font-extrabold uppercase',
        2: 'text-3xl md:text-4xl font-bold',
        3: 'text-2xl font-semibold',
        4: 'text-xl font-semibold',
        5: 'text-lg font-semibold',
        6: 'text-base font-semibold',
      }

      return (
        <HeadingTag 
          key={index} 
          className={`font-header text-[#f5f5f5] tracking-tight mt-12 mb-6 ${sizes[validLevel]} break-words`}
        >
          {block.text}
        </HeadingTag>
      )
    }
    if (block.type === 'paragraph') {
      return (
        <p key={index} className="font-body text-[#e0e0e0] text-base leading-relaxed mb-6 break-words">
          {block.text}
        </p>
      )
    }
    if (block.type === 'list') {
      return (
        <ul key={index} className="space-y-4 mb-8">
          {block.items?.map((item, i) => (
            <li key={i} className="flex items-start gap-4">
              <Diamond className="size-3 text-[#d4af37] flex-shrink-0 mt-1.5 fill-current" />
              <span className="font-body text-[#e0e0e0] text-base leading-relaxed flex-1 min-w-0 break-words">
                {item}
              </span>
            </li>
          ))}
        </ul>
      )
    }
    return <p key={index} className="font-body text-[#e0e0e0] text-base leading-relaxed mb-6">{block.text}</p>
  }, [])

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#080808] w-full relative overflow-hidden">
        {/* Cinematic Grain Texture */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-50"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
        />
        <section className="w-full bg-[#080808] relative overflow-hidden h-[80vh] min-h-[600px] flex items-end">
          <div className="container mx-auto px-8 py-24 relative z-10 space-y-6">
            <Skeleton className="h-8 w-32 bg-[#1a1a1a] rounded-sm" />
            <Skeleton className="h-16 w-3/4 bg-[#1a1a1a]" />
            <Skeleton className="h-6 w-48 bg-[#1a1a1a]" />
          </div>
        </section>
        <section className="w-full bg-[#080808] relative overflow-hidden">
          <div className="container mx-auto px-8 py-20 flex gap-8">
            <div className="flex-1 space-y-6">
              <Skeleton className="h-24 w-full bg-[#111111]" />
              <Skeleton className="h-6 w-full bg-[#111111]" />
              <Skeleton className="h-6 w-5/6 bg-[#111111]" />
              <Skeleton className="h-6 w-4/6 bg-[#111111]" />
            </div>
            <div className="w-[33%] hidden lg:block">
              <Skeleton className="h-64 w-full bg-[#111111] rounded-lg" />
            </div>
          </div>
        </section>
      </main>
    )
  }

  if (!article) {
    return (
      <main className="min-h-screen bg-[#080808] flex items-center justify-center w-full relative overflow-hidden text-center">
        {/* Cinematic Grain Texture */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-50"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
        />
        <div className="container mx-auto px-8 py-20 space-y-6 flex flex-col items-center">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase text-[#f5f5f5] tracking-tight">Article Not Found</h2>
          <p className="font-body text-[#888888] text-base mb-8 max-w-[600px]">
            The article you are looking for does not exist or has been removed from our archives.
          </p>
          <button 
            onClick={handleBookVehicle} 
            className="inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] border-none rounded-sm px-8 py-4 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98]"
          >
            Explore Fleet
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#080808] text-[#f5f5f5] selection:bg-[#d4af37] selection:text-[#080808] w-full relative">
      {/* Cinematic Grain Texture (Global) */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-[100]"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />

      {/* Section 1: Cinematic Article Hero */}
      <section 
        data-controller-name="Article Hero"
        className="w-full relative overflow-hidden h-[85vh] min-h-[600px] flex flex-col justify-end bg-[#080808]"
      >
        <div className="absolute inset-0 z-0">
          <EditableImg
            propKey="article-hero-bg"
            needLargeImage={true}
            description="Immersive luxury vehicle or scenic landscape photography spanning the screen, cinematic midnight lighting."
            keywords={article.featuredImageUrl}
            className="w-full h-full object-cover"
          />
          {/* Obsidian-to-transparent gradient rising from bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-transparent" />
          {/* Razor-thin metallic edge highlight at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent" />
        </div>

        <div className="container mx-auto px-8 py-24 relative z-10 w-full">
          <div className="flex flex-col items-start gap-6 w-full">
            {/* Category Badge */}
            <span className="inline-flex items-center justify-center font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] bg-[#0a0a0a99] backdrop-blur-[16px] border border-[#d4af37]/30 rounded-full px-4 py-1.5 shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] truncate max-w-full">
              {CATEGORY_LABELS[article.category] || article.category}
            </span>
            
            {/* Article Title */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-[56px] leading-[1.1] font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_#00000099] line-clamp-3 w-full">
              {article.title}
            </h1>

            {/* Meta Information Bar */}
            <div className="flex items-center flex-wrap gap-4 font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888]">
              <span className="truncate">{formattedPublishDate}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] flex-shrink-0" />
              <span className="flex items-center gap-2 truncate">
                <Clock className="size-4" />
                {article.estimatedReadTime} MIN READ
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Editorial Content Architecture */}
      <section 
        data-controller-name="Article Content"
        className="w-full bg-[#080808] relative overflow-hidden"
      >
        <div className="container mx-auto px-8 py-20">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start w-full">
            
            {/* Left Column (8/12 width) */}
            <div className="flex-1 w-full min-w-0 flex flex-col">
              {/* Excerpt Block */}
              {article.excerpt && (
                <div className="mb-12 pb-12 border-b border-[#2a2a2a]">
                  <p className="font-body text-xl md:text-2xl leading-relaxed text-[#f5f5f5] font-medium break-words">
                    {article.excerpt}
                  </p>
                </div>
              )}

              {/* Rich Text Body */}
              <article className="w-full flex flex-col min-w-0">
                {article.contentJson?.blocks?.map((block, index) => 
                  renderContentBlock(block, index)
                )}
              </article>

              {/* Tags Row */}
              {article.tagsJson?.items && article.tagsJson.items.length > 0 && (
                <div className="mt-16 pt-8 border-t border-[#2a2a2a] flex flex-wrap gap-3 w-full">
                  {article.tagsJson.items.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="inline-flex items-center justify-center font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] bg-[#111111] px-4 py-2 rounded-sm truncate max-w-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column (4/12 width) - Sticky Sidebar */}
            <aside className="w-full lg:w-[380px] flex-shrink-0 flex flex-col gap-8 lg:sticky lg:top-24">
              {/* Quick Booking Glassmorphic Card */}
              <div className="bg-[#0a0a0a99] backdrop-blur-[24px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_24px_48px_-12px_#00000099] rounded-lg p-6 flex flex-col gap-6 relative overflow-hidden">
                {/* Subtle internal gradient highlight */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#d4af37]/10 to-transparent blur-2xl pointer-events-none" />
                
                <h3 className="font-header text-xl font-bold tracking-tight text-[#f5f5f5] leading-snug line-clamp-3">
                  Planning this route? Secure your premium ride.
                </h3>
                
                <button 
                  onClick={handleBookVehicle} 
                  className="w-full inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] border-none rounded-sm px-6 py-4 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98] group"
                >
                  View Fleet Availability
                  <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Share Article Module */}
              <div className="flex flex-col gap-4">
                <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888]">
                  Share Editorial
                </span>
                <div className="flex items-center gap-3">
                  {[
                    { icon: Twitter, label: 'Twitter' },
                    { icon: Facebook, label: 'Facebook' },
                    { icon: LinkIcon, label: 'Copy Link' },
                  ].map((item, idx) => (
                    <button 
                      key={idx}
                      onClick={handleShareArticle}
                      aria-label={item.label}
                      className="size-12 rounded-full bg-[#111111] border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] hover:bg-[#1a1a1a] hover:border-[#888888]/30 hover:text-[#d4af37] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                    >
                      <item.icon className="size-4" strokeWidth={1.5} />
                    </button>
                  ))}
                </div>
              </div>
            </aside>

          </div>
        </div>
      </section>

      {/* Section 3: The Grand Booking CTA Banner */}
      <section 
        data-controller-name="Booking CTA Banner"
        className="w-full bg-[#080808] relative overflow-hidden"
      >
        <div className="container mx-auto px-8 py-20">
          <div className="w-full bg-[#111111] rounded-lg shadow-[0_32px_64px_-16px_#000000cc] relative overflow-hidden flex flex-col md:flex-row items-center justify-between p-10 md:p-16 gap-8">
            {/* Right edge glowing amber effect */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-[#d4af37]/20 via-[#d4af37]/5 to-transparent blur-3xl pointer-events-none mix-blend-screen" />
            
            {/* Left side pattern overlay */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-1/3 opacity-[0.06] pointer-events-none" 
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='1' cy='1' r='1' fill='%232a2a2a' fill-opacity='0.2'/%3E%3C/svg%3E")` }}
            />

            <div className="flex flex-col gap-3 relative z-10 w-full md:w-auto flex-1 min-w-0">
              <h2 className="font-header text-3xl md:text-4xl font-bold tracking-tight text-[#f5f5f5] uppercase truncate w-full">
                Drive Morocco in Absolute Luxury.
              </h2>
              <p className="font-body text-[#e0e0e0] text-lg max-w-[500px] truncate w-full">
                Turn this itinerary into reality with our premium fleet.
              </p>
            </div>

            <div className="relative z-10 flex-shrink-0 w-full md:w-auto">
              <button 
                onClick={handleBookVehicle} 
                className="w-full md:w-auto inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] border-none rounded-sm px-10 py-5 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98] shadow-[0_10px_15px_-3px_#000000b3]"
              >
                Book Your Vehicle
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Related Editorial Insights */}
      {relatedArticles.length > 0 && (
        <section 
          data-controller-name="Related Articles"
          className="w-full bg-[#080808] relative overflow-hidden"
        >
          <div className="container mx-auto px-8 py-20">
            {/* Section Header */}
            <div className="mb-12 border-b border-[#2a2a2a] pb-6">
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight uppercase text-[#f5f5f5]">
                Continue Exploring
              </h2>
            </div>
            
            {/* Article Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedArticles.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => handleRelatedArticleClick(item.slug)}
                  className="group bg-[#111111] rounded-lg relative overflow-hidden shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col h-[420px]"
                >
                  {/* Image Block */}
                  <div className="h-1/2 w-full relative overflow-hidden bg-[#1a1a1a]">
                    <EditableImg 
                      propKey={`related-img-${item.id}`}
                      keywords={item.featuredImageUrl}
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                    {/* Charcoal velvet tint overlay for text contrast and premium feel */}
                    <div className="absolute inset-0 bg-[#080808]/20 mix-blend-multiply pointer-events-none" />
                  </div>

                  {/* Data Block (Deep-space layering) */}
                  <div className="h-1/2 p-6 flex flex-col justify-between relative z-10 w-full min-w-0">
                    <div className="space-y-4 w-full">
                      <span className="inline-flex font-body text-[10px] font-semibold tracking-[0.2em] uppercase text-[#d4af37] truncate max-w-full">
                        {CATEGORY_LABELS[item.category] || item.category}
                      </span>
                      <h3 className="font-header text-xl font-bold tracking-tight text-[#f5f5f5] line-clamp-2 leading-snug w-full">
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] pt-4 border-t border-[#2a2a2a] w-full">
                      <span className="truncate flex-1 min-w-0 pr-4">{formatDateSafely(item.publishDate)}</span>
                      <span className="flex-shrink-0">{item.estimatedReadTime} MIN</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
