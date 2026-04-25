'use client';

import React from 'react';
import type { FaqCategory } from '@/frontend/actions/Faq';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Skeleton } from '@/components/ui/skeleton';
import type { FaqState, FaqHandlers } from '@/frontend/hooks/useFaq';
import { ChevronRight, HelpCircle, Phone, Plus, Minus, Search, Layers } from 'lucide-react';
import EditableImg from '@/@base/EditableImg';
interface Props {
  state: FaqState;
  handlers: FaqHandlers;
}
export const FaqView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    faqList,
    currentCategory,
    categoryLabels,
    allCategories,
    allQuestionsLabel
  } = state;
  const {
    handleCategoryClick,
    handleContactConcierge
  } = handlers;
  return <div className="w-full min-h-screen bg-[#080808] text-[#f5f5f5] selection:bg-[#d4af37] selection:text-[#080808] flex flex-col" data-api-unique-id="faqview-r5ad3a1af1030a41f-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
      {/* Outer noise texture applied to the whole page backdrop for consistent cinematic grain */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[-1]" style={{
      backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27noiseFilter%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23noiseFilter)%27/%3E%3C/svg%3E')"
    }} data-api-unique-id="faqview-rd7632165205e8a41-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />

      {/* Section 1: Cinematic Hero Section */}
      <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Faq Platform Hero" data-api-unique-id="faqview-r52492e177c68c534-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
        <div className="absolute inset-0 z-0" data-api-unique-id="faqview-r9d859232ff1895d7-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
          <EditableImg propKey="faqHeroVisual" needLargeImage={true} description="Cinematic wide shot capturing a sleek, high-end luxury vehicle parked in a sprawling Moroccan desert landscape at midnight. Illuminated by heavy, diffuse moonlight and sparse sharp stadium-like spotlights, creating intense dark reflections on frosted automotive glass. Deep obsidian shadows and platinum metallic highlights." keywords="morocco luxury car night cinematic" className="w-full h-full object-cover object-center" data-api-unique-id="faqview-r55f789ce6a8d9c56-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />
          <div className="absolute inset-0 bg-[#080808]/80 backdrop-blur-[8px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d]" data-api-unique-id="faqview-r313fb5ee5189be2e-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />
        </div>

        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-center text-center w-full" data-api-unique-id="faqview-rd166efb74bd00304-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
          <nav aria-label="breadcrumb" className="mb-10 inline-flex items-center space-x-3 rounded-full bg-[#111111]/80 backdrop-blur-md px-6 py-2 border border-[#2a2a2a] shadow-[0_10px_15px_-3px_#000000b3]" data-api-unique-id="faqview-r13e180aacfddd651-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] truncate" data-api-unique-id="faqview-rca13819ccaf3b542-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">Home</span>
            <ChevronRight className="size-3 text-[#555555] shrink-0" data-api-unique-id="faqview-r4d0f34f888c78919-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] truncate" data-api-unique-id="faqview-r8afe3dd744817d3c-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">FAQ</span>
          </nav>

          <div className="w-full flex justify-center" data-api-unique-id="faqview-r9f7d800c49f00362-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
            <h1 className="font-display text-4xl leading-tight md:text-5xl font-extrabold tracking-tight text-[#f5f5f5] uppercase mb-6 drop-shadow-[0_4px_12px_#00000099] w-full lg:w-[85%] truncate whitespace-normal [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden" data-api-unique-id="faqview-r06cf5e6c5c174dac-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
              Client Support & Inquiries
            </h1>
          </div>
          
          <div className="w-full flex justify-center" data-api-unique-id="faqview-r4d0e1e6493f64e85-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
            <p className="font-body text-base md:text-lg text-[#888888] leading-relaxed w-full lg:w-3/5 line-clamp-3 overflow-hidden text-center" data-api-unique-id="faqview-rba0099c37379b838-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
              Everything you need to know to ensure a flawless Moroccan journey with our premium fleet. Refined answers for discerning travelers.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: FAQ Core Interface (Grid Layout) */}
      <section className="w-full bg-[#080808]" data-controller-name="Knowledge Knowledgebase Area" data-api-unique-id="faqview-r69867d4feebf07de-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
        <div className="container mx-auto px-8 py-20" data-api-unique-id="faqview-rdacc0980f5d4af9c-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start" data-api-unique-id="faqview-rc4253e046c64c10c-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
            
            {/* Left Column: Category Navigation Sidebar */}
            <aside className="lg:col-span-3 sticky top-24 lg:top-32 space-y-8 flex flex-col" data-api-unique-id="faqview-r2e2cd3bf2787d0f0-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
              <div className="pb-4 border-b border-[#2a2a2a] w-full inline-flex items-center gap-3" data-api-unique-id="faqview-r4ed82261669d09ce-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                <Layers className="size-4 text-[#d4af37] shrink-0" data-api-unique-id="faqview-re807ea4f7bee9d61-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />
                <h2 className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] truncate" data-api-unique-id="faqview-r10f5e4412c97acf8-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                  Topic Categories
                </h2>
              </div>
              <nav className="flex flex-col space-y-2 w-full" data-api-unique-id="faqview-r03350ba54558c253-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                <button type="button" onClick={() => handleCategoryClick(null)} className={`w-full group relative flex items-center justify-between px-5 py-4 transition-all duration-300 rounded-[2px] border-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${currentCategory === null ? 'bg-[#d4af37] text-[#080808] shadow-[0_0_24px_-4px_#d4af3766]' : 'bg-transparent text-[#f5f5f5] hover:bg-[#1a1a1a] hover:translate-x-1'}`} data-api-unique-id="faqview-rda233477ffb383ca-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                  <span className="font-body text-xs md:text-sm font-bold tracking-[0.1em] uppercase truncate pr-4" data-api-unique-id="faqview-r2fb79d8d76c16ace-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                    {allQuestionsLabel}
                  </span>
                  {currentCategory === null && <ChevronRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" data-api-unique-id="faqview-r505e014ecbe747c9-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />}
                </button>
                
                {allCategories.map((cat: FaqCategory, index) => <button key={cat} type="button" onClick={() => handleCategoryClick(cat)} className={`w-full group relative flex items-center justify-between px-5 py-4 transition-all duration-300 rounded-[2px] border-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${currentCategory === cat ? 'bg-[#d4af37] text-[#080808] shadow-[0_0_24px_-4px_#d4af3766]' : 'bg-transparent text-[#f5f5f5] hover:bg-[#1a1a1a] hover:translate-x-1'}`} data-api-unique-id="faqview-r9cd034b2bdcad93a-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1">
                    <span className="font-body text-xs md:text-sm font-bold tracking-[0.1em] uppercase truncate pr-4" data-api-unique-id="faqview-r8845ed5f3ffd8490-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1">
                      {categoryLabels[cat]}
                    </span>
                    {currentCategory === cat && <ChevronRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" data-api-unique-id="faqview-re57a1a765342d7b6-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1" />}
                  </button>)}
              </nav>
            </aside>

            {/* Right Column: Accordion Content Area */}
            <main className="lg:col-span-9 space-y-8 min-w-0 flex flex-col w-full" data-api-unique-id="faqview-r20a9d0b8d560a6f7-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
              <header className="flex items-center gap-5 border-b border-[#2a2a2a] pb-6 mb-4 w-full" data-api-unique-id="faqview-rd0c248fd37636787-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                <div className="size-14 rounded-full bg-[#1a1a1a]/80 flex shrink-0 items-center justify-center text-[#d4af37] backdrop-blur-md shadow-[0_10px_15px_-3px_#000000b3]" data-api-unique-id="faqview-r6812b5814f60ad8f-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                  <HelpCircle className="size-6 stroke-[1.5]" data-api-unique-id="faqview-r99c387c8c6d6083d-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col" data-api-unique-id="faqview-r958dbef9e9f12ae9-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                  <span className="font-body text-[10px] font-semibold tracking-[0.2em] uppercase text-[#888888] mb-1 truncate block w-full" data-api-unique-id="faqview-r670756ef2afbb088-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                    Current Directory
                  </span>
                  <h3 className="font-header text-2xl md:text-3xl font-bold tracking-tight text-[#f5f5f5] truncate block w-full" data-api-unique-id="faqview-r55837b990d7a44a8-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                    {currentCategory ? categoryLabels[currentCategory] : allQuestionsLabel}
                  </h3>
                </div>
              </header>

              <div className="w-full" data-api-unique-id="faqview-rdd271e6e7e721eda-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                {loading ? <div className="flex flex-col space-y-5 w-full" data-api-unique-id="faqview-r6100955e42b323ab-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                    <Skeleton className="h-[88px] w-full bg-[#111111] rounded-lg" data-api-unique-id="faqview-r2b9d069b0b662b8b-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />
                    <Skeleton className="h-[88px] w-full bg-[#111111] rounded-lg" data-api-unique-id="faqview-r39629ba3e736febc-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />
                    <Skeleton className="h-[88px] w-full bg-[#111111] rounded-lg" data-api-unique-id="faqview-r7397d97494d94bc6-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />
                    <Skeleton className="h-[88px] w-full bg-[#111111] rounded-lg" data-api-unique-id="faqview-rcde9bf4bf258055f-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />
                  </div> : faqList.length === 0 ? <div className="w-full bg-[#111111] rounded-lg p-12 flex flex-col items-center justify-center text-center shadow-[0_24px_48px_-12px_#00000099] border border-[#2a2a2a]/30" data-api-unique-id="faqview-r0c58fe259e939ffc-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                    <Search className="size-12 text-[#888888]/40 mb-6 stroke-[1]" data-api-unique-id="faqview-r3cc152817bd5dfaa-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />
                    <h4 className="font-header text-lg font-semibold text-[#f5f5f5] mb-2 truncate max-w-full" data-api-unique-id="faqview-rbffb74fbb6ce62ed-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">No Direct Inquiries Found</h4>
                    <p className="font-body text-[#888888] line-clamp-2 w-full lg:w-2/3 mx-auto" data-api-unique-id="faqview-r27205e514aa98284-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                      Our system hasn't populated answers for this specific division yet. 
                      Please contact our concierge for immediate assistance.
                    </p>
                  </div> : <Accordion type="multiple" className="w-full flex flex-col space-y-5" data-api-unique-id="faqview-r71811444672de2de-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                    {faqList.map((faq, index) => <AccordionItem key={faq.faq_id} value={faq.faq_id} className="bg-[#111111] border-none rounded-[8px] overflow-hidden group hover:shadow-[0_32px_64px_-16px_#000000cc] shadow-[0_24px_48px_-12px_#00000099] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="faqview-ra8863beb92dd127e-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1">
                        <AccordionTrigger className="w-full flex items-center justify-between px-6 py-6 hover:no-underline [&>svg:last-child]:hidden focus-visible:ring-inset" data-api-unique-id="faqview-rf2badeeed6905edf-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1">
                          <div className="flex-1 text-left pr-6 min-w-0" data-api-unique-id="faqview-rd7f9495bd02f847d-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1">
                            <h4 className="font-header text-lg md:text-xl font-bold text-[#f5f5f5] truncate block w-full tracking-tight" data-api-unique-id="faqview-r2f4827e576781963-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1" data-api-bind-info={`faqList-${index}-faq_question`} data-api-map-var-name='faq'>
                              {faq.faq_question}
                            </h4>
                          </div>
                          <div className="shrink-0 size-10 rounded-full bg-[#1a1a1a] shadow-inner text-[#888888] flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[state=open]:text-[#080808] group-data-[state=open]:bg-[#d4af37] hover:text-[#f5f5f5]" data-api-unique-id="faqview-rc4362e00981fad22-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1">
                             <Plus className="size-5 stroke-[1.5] group-data-[state=open]:hidden transition-all duration-500" data-api-unique-id="faqview-r24c9f43dc51a7701-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1" />
                             <Minus className="size-5 stroke-[2] hidden group-data-[state=open]:block transition-all duration-500" data-api-unique-id="faqview-r0c2347fd2add178a-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1" />
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-8 pt-0 w-full text-left bg-transparent" data-api-unique-id="faqview-r5d9f1061b7982d63-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1">
                          <div className="w-full border-t border-[#2a2a2a]/60 pt-6" data-api-unique-id="faqview-r18b25e5da83ea27b-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1">
                            <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-6 w-full lg:w-[90%] break-words" data-api-unique-id="faqview-rc6de6f58d32479c6-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" data-api-in-loop="1" data-api-bind-info={`faqList-${index}-faq_answer`} data-api-map-var-name='faq'>
                              {faq.faq_answer}
                            </p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>)}
                  </Accordion>}
              </div>
            </main>
          </div>
        </div>
      </section>

      {/* Section 3: Premium Concierge CTA Block */}
      <section className="w-full bg-[#080808] border-t border-[#2a2a2a]/30" data-controller-name="Service Action Interface" data-api-unique-id="faqview-ra4042c23a20610f9-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
        <div className="container mx-auto px-8 py-20 lg:py-24 flex justify-center w-full" data-api-unique-id="faqview-r78d7c4f84a5dccc9-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
          <div className="w-full relative bg-[#111111] border-none rounded-lg p-10 md:p-16 flex flex-col items-center text-center shadow-[0_32px_64px_-16px_#000000cc] overflow-hidden group" data-api-unique-id="faqview-r20422b577a3f0c0d-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
             {/* Glassmorphism Inner Highlight */}
             <div className="absolute inset-0 pointer-events-none rounded-lg shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d]" data-api-unique-id="faqview-r7960bb49cb1a0547-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView"></div>
             
             {/* Large ambient glow behind icon */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#d4af37]/5 blur-[80px] rounded-full pointer-events-none" data-api-unique-id="faqview-r48f70c01b893c5e2-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView"></div>

             <div className="relative size-16 md:size-20 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#d4af37] mb-8 ring-1 ring-[#d4af37]/30 shadow-[0_10px_15px_-3px_#000000b3]" data-api-unique-id="faqview-rf83dcc8c8196c3b7-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                <Phone className="size-8 md:size-10 stroke-[1.5]" data-api-unique-id="faqview-rc00c7d23f4b3259d-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView" />
             </div>

             <h2 className="font-header text-3xl md:text-5xl font-bold tracking-tight text-[#f5f5f5] mb-5 w-full truncate whitespace-normal [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical]" data-api-unique-id="faqview-rccba2f931bd44ed6-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                Require specialized assistance?
             </h2>
             
             <p className="font-body text-base md:text-lg text-[#888888] leading-relaxed mb-10 w-full lg:w-2/3 line-clamp-3" data-api-unique-id="faqview-rd62f7c0487eb7f7b-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                Our dedicated concierge team is available around the clock to orchestrate your perfect Moroccan journey. Connect with us directly for bespoke planning.
             </p>
             
             <Button size="lg" onClick={handleContactConcierge} className="w-full sm:w-auto min-w-[240px] inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] border-none rounded-[2px] px-10 py-8 text-sm hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]" data-api-unique-id="faqview-r05fe31fab5ef73db-s2648049148" data-api-unique-page-name="src/frontend/components/FaqView">
                Contact Concierge
             </Button>
          </div>
        </div>
      </section>
    </div>;
};