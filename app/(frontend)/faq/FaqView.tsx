'use client'

import React from 'react'
import type { FaqCategory } from '@/frontend/actions/Faq'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { Skeleton } from '@/components/ui/skeleton'
import type { FaqState, FaqHandlers } from '@/frontend/hooks/useFaq'
import { ChevronRight, HelpCircle, Phone, Plus, Minus, Search, Layers } from 'lucide-react'
import EditableImg from '@/@base/EditableImg'

interface Props {
  state: FaqState
  handlers: FaqHandlers
}

export const FaqView = ({ state, handlers }: Props) => {
  const {
    loading,
    faqList,
    currentCategory,
    categoryLabels,
    allCategories,
    allQuestionsLabel,
  } = state

  const { handleCategoryClick, handleContactConcierge } = handlers

  return (
    <div className="w-full min-h-screen bg-[#080808] text-[#f5f5f5] selection:bg-[#d4af37] selection:text-[#080808] flex flex-col">
      {/* Outer noise texture applied to the whole page backdrop for consistent cinematic grain */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-[-1]" 
        style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27noiseFilter%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23noiseFilter)%27/%3E%3C/svg%3E')" }}
      />

      {/* Section 1: Cinematic Hero Section */}
      <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Faq Platform Hero">
        <div className="absolute inset-0 z-0">
          <EditableImg
            propKey="faqHeroVisual"
            needLargeImage={true}
            description="Cinematic wide shot capturing a sleek, high-end luxury vehicle parked in a sprawling Moroccan desert landscape at midnight. Illuminated by heavy, diffuse moonlight and sparse sharp stadium-like spotlights, creating intense dark reflections on frosted automotive glass. Deep obsidian shadows and platinum metallic highlights."
            keywords="morocco luxury car night cinematic"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#080808]/80 backdrop-blur-[8px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d]" />
        </div>

        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-center text-center w-full">
          <nav aria-label="breadcrumb" className="mb-10 inline-flex items-center space-x-3 rounded-full bg-[#111111]/80 backdrop-blur-md px-6 py-2 border border-[#2a2a2a] shadow-[0_10px_15px_-3px_#000000b3]">
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] truncate">Home</span>
            <ChevronRight className="size-3 text-[#555555] shrink-0" />
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] truncate">FAQ</span>
          </nav>

          <div className="w-full flex justify-center">
            <h1 className="font-display text-4xl leading-tight md:text-5xl font-extrabold tracking-tight text-[#f5f5f5] uppercase mb-6 drop-shadow-[0_4px_12px_#00000099] w-full lg:w-[85%] truncate whitespace-normal [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden">
              Client Support & Inquiries
            </h1>
          </div>
          
          <div className="w-full flex justify-center">
            <p className="font-body text-base md:text-lg text-[#888888] leading-relaxed w-full lg:w-3/5 line-clamp-3 overflow-hidden text-center">
              Everything you need to know to ensure a flawless Moroccan journey with our premium fleet. Refined answers for discerning travelers.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: FAQ Core Interface (Grid Layout) */}
      <section className="w-full bg-[#080808]" data-controller-name="Knowledge Knowledgebase Area">
        <div className="container mx-auto px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            
            {/* Left Column: Category Navigation Sidebar */}
            <aside className="lg:col-span-3 sticky top-24 lg:top-32 space-y-8 flex flex-col">
              <div className="pb-4 border-b border-[#2a2a2a] w-full inline-flex items-center gap-3">
                <Layers className="size-4 text-[#d4af37] shrink-0" />
                <h2 className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] truncate">
                  Topic Categories
                </h2>
              </div>
              <nav className="flex flex-col space-y-2 w-full">
                <button
                  type="button"
                  onClick={() => handleCategoryClick(null)}
                  className={`w-full group relative flex items-center justify-between px-5 py-4 transition-all duration-300 rounded-[2px] border-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${
                    currentCategory === null 
                      ? 'bg-[#d4af37] text-[#080808] shadow-[0_0_24px_-4px_#d4af3766]' 
                      : 'bg-transparent text-[#f5f5f5] hover:bg-[#1a1a1a] hover:translate-x-1'
                  }`}
                >
                  <span className="font-body text-xs md:text-sm font-bold tracking-[0.1em] uppercase truncate pr-4">
                    {allQuestionsLabel}
                  </span>
                  {currentCategory === null && (
                     <ChevronRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                </button>
                
                {allCategories.map((cat: FaqCategory) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className={`w-full group relative flex items-center justify-between px-5 py-4 transition-all duration-300 rounded-[2px] border-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${
                      currentCategory === cat 
                        ? 'bg-[#d4af37] text-[#080808] shadow-[0_0_24px_-4px_#d4af3766]' 
                        : 'bg-transparent text-[#f5f5f5] hover:bg-[#1a1a1a] hover:translate-x-1'
                    }`}
                  >
                    <span className="font-body text-xs md:text-sm font-bold tracking-[0.1em] uppercase truncate pr-4">
                      {categoryLabels[cat]}
                    </span>
                    {currentCategory === cat && (
                       <ChevronRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                    )}
                  </button>
                ))}
              </nav>
            </aside>

            {/* Right Column: Accordion Content Area */}
            <main className="lg:col-span-9 space-y-8 min-w-0 flex flex-col w-full">
              <header className="flex items-center gap-5 border-b border-[#2a2a2a] pb-6 mb-4 w-full">
                <div className="size-14 rounded-full bg-[#1a1a1a]/80 flex shrink-0 items-center justify-center text-[#d4af37] backdrop-blur-md shadow-[0_10px_15px_-3px_#000000b3]">
                  <HelpCircle className="size-6 stroke-[1.5]" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <span className="font-body text-[10px] font-semibold tracking-[0.2em] uppercase text-[#888888] mb-1 truncate block w-full">
                    Current Directory
                  </span>
                  <h3 className="font-header text-2xl md:text-3xl font-bold tracking-tight text-[#f5f5f5] truncate block w-full">
                    {currentCategory ? categoryLabels[currentCategory] : allQuestionsLabel}
                  </h3>
                </div>
              </header>

              <div className="w-full">
                {loading ? (
                  <div className="flex flex-col space-y-5 w-full">
                    <Skeleton className="h-[88px] w-full bg-[#111111] rounded-lg" />
                    <Skeleton className="h-[88px] w-full bg-[#111111] rounded-lg" />
                    <Skeleton className="h-[88px] w-full bg-[#111111] rounded-lg" />
                    <Skeleton className="h-[88px] w-full bg-[#111111] rounded-lg" />
                  </div>
                ) : faqList.length === 0 ? (
                  <div className="w-full bg-[#111111] rounded-lg p-12 flex flex-col items-center justify-center text-center shadow-[0_24px_48px_-12px_#00000099] border border-[#2a2a2a]/30">
                    <Search className="size-12 text-[#888888]/40 mb-6 stroke-[1]" />
                    <h4 className="font-header text-lg font-semibold text-[#f5f5f5] mb-2 truncate max-w-full">No Direct Inquiries Found</h4>
                    <p className="font-body text-[#888888] line-clamp-2 w-full lg:w-2/3 mx-auto">
                      Our system hasn't populated answers for this specific division yet. 
                      Please contact our concierge for immediate assistance.
                    </p>
                  </div>
                ) : (
                  <Accordion type="multiple" className="w-full flex flex-col space-y-5">
                    {faqList.map((faq) => (
                      <AccordionItem 
                        key={faq.faq_id} 
                        value={faq.faq_id}
                        className="bg-[#111111] border-none rounded-[8px] overflow-hidden group hover:shadow-[0_32px_64px_-16px_#000000cc] shadow-[0_24px_48px_-12px_#00000099] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      >
                        <AccordionTrigger className="w-full flex items-center justify-between px-6 py-6 hover:no-underline [&>svg:last-child]:hidden focus-visible:ring-inset">
                          <div className="flex-1 text-left pr-6 min-w-0">
                            <h4 className="font-header text-lg md:text-xl font-bold text-[#f5f5f5] truncate block w-full tracking-tight">
                              {faq.faq_question}
                            </h4>
                          </div>
                          <div className="shrink-0 size-10 rounded-full bg-[#1a1a1a] shadow-inner text-[#888888] flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[state=open]:text-[#080808] group-data-[state=open]:bg-[#d4af37] hover:text-[#f5f5f5]">
                             <Plus className="size-5 stroke-[1.5] group-data-[state=open]:hidden transition-all duration-500" />
                             <Minus className="size-5 stroke-[2] hidden group-data-[state=open]:block transition-all duration-500" />
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-8 pt-0 w-full text-left bg-transparent">
                          <div className="w-full border-t border-[#2a2a2a]/60 pt-6">
                            <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-6 w-full lg:w-[90%] break-words">
                              {faq.faq_answer}
                            </p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                )}
              </div>
            </main>
          </div>
        </div>
      </section>

      {/* Section 3: Premium Concierge CTA Block */}
      <section className="w-full bg-[#080808] border-t border-[#2a2a2a]/30" data-controller-name="Service Action Interface">
        <div className="container mx-auto px-8 py-20 lg:py-24 flex justify-center w-full">
          <div className="w-full relative bg-[#111111] border-none rounded-lg p-10 md:p-16 flex flex-col items-center text-center shadow-[0_32px_64px_-16px_#000000cc] overflow-hidden group">
             {/* Glassmorphism Inner Highlight */}
             <div className="absolute inset-0 pointer-events-none rounded-lg shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d]"></div>
             
             {/* Large ambient glow behind icon */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#d4af37]/5 blur-[80px] rounded-full pointer-events-none"></div>

             <div className="relative size-16 md:size-20 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#d4af37] mb-8 ring-1 ring-[#d4af37]/30 shadow-[0_10px_15px_-3px_#000000b3]">
                <Phone className="size-8 md:size-10 stroke-[1.5]" />
             </div>

             <h2 className="font-header text-3xl md:text-5xl font-bold tracking-tight text-[#f5f5f5] mb-5 w-full truncate whitespace-normal [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical]">
                Require specialized assistance?
             </h2>
             
             <p className="font-body text-base md:text-lg text-[#888888] leading-relaxed mb-10 w-full lg:w-2/3 line-clamp-3">
                Our dedicated concierge team is available around the clock to orchestrate your perfect Moroccan journey. Connect with us directly for bespoke planning.
             </p>
             
             <Button
                size="lg"
                onClick={handleContactConcierge}
                className="w-full sm:w-auto min-w-[240px] inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] border-none rounded-[2px] px-10 py-8 text-sm hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
             >
                Contact Concierge
             </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
