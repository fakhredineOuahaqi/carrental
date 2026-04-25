'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { Faq, Contact } from '@/frontend/route-params';
import type { FaqCategory, FaqItem } from '@/frontend/actions/Faq';
import { getFaqList } from '@/frontend/actions/Faq';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Skeleton } from '@/components/ui/skeleton';

// ===== Enums Mapping =====
const CATEGORY_LABELS: Record<FaqCategory, string> = {
  BOOKING: 'Booking',
  DOCUMENTS: 'Required Documents',
  PAYMENT: 'Payment & Deposits',
  INSURANCE: 'Insurance Coverage',
  AIRPORT_PICKUP: 'Airport Pickup'
};
const ALL_CATEGORIES: FaqCategory[] = ['BOOKING', 'DOCUMENTS', 'PAYMENT', 'INSURANCE', 'AIRPORT_PICKUP'];
const ALL_QUESTIONS_LABEL = 'All Questions';
const DEFAULT_CTA_SUBJECT = 'General Inquiry';
export default function FaqPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    category: urlCategory
  } = Faq.getParams(searchParams);

  // Normalize URL parameter to match Enum exactly, or null if it's "All" or invalid
  const currentCategory = ALL_CATEGORIES.includes(urlCategory.toUpperCase() as FaqCategory) ? urlCategory.toUpperCase() as FaqCategory : null;

  // ===== State =====
  const [loading, setLoading] = useState<boolean>(true);
  const [faqList, setFaqList] = useState<FaqItem[]>([]);

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    const fetchFaqs = async () => {
      try {
        setLoading(true);
        const payload = currentCategory ? {
          category: currentCategory
        } : {};
        const data = await getFaqList(payload);
        if (isMounted) {
          setFaqList(data.list);
        }
      } catch (error: any) {
        if (isMounted) {
          toast.error(error.message || 'Failed to load FAQs');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    fetchFaqs();
    return () => {
      isMounted = false;
    };
  }, [currentCategory]);

  // ===== Handlers =====
  const handleCategoryClick = (category: FaqCategory | null) => {
    if (category) {
      Faq.navigateWithCategory(router, {
        category: category.toLowerCase()
      });
    } else {
      Faq.navigateToDefault(router);
    }
  };
  const handleContactConcierge = () => {
    const subject = currentCategory ? CATEGORY_LABELS[currentCategory] : DEFAULT_CTA_SUBJECT;
    Contact.navigateWithSubject(router, {
      subject
    });
  };

  // ===== Render Helpers =====
  const renderSidebarMenu = () => {
    return <nav data-api-unique-id='faqview-skeleton-with-logic-r90494b3da082c4ea-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
        <h2 data-api-unique-id='faqview-skeleton-with-logic-reafc56d3545bfca8-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>Topic Categories</h2>
        <ul data-api-unique-id='faqview-skeleton-with-logic-r1b735195268f30db-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
          <li data-api-unique-id='faqview-skeleton-with-logic-rb8f03f45bd9b2c09-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
            <Button variant={currentCategory === null ? 'default' : 'ghost'} onClick={() => handleCategoryClick(null)} data-api-unique-id='faqview-skeleton-with-logic-r913d2553c0c8cbfb-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
              {ALL_QUESTIONS_LABEL}
            </Button>
          </li>
          {ALL_CATEGORIES.map((cat, index) => <li key={cat} data-api-unique-id='faqview-skeleton-with-logic-ra24c83a27f0be2de-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic' data-api-in-loop='1'>
              <Button variant={currentCategory === cat ? 'default' : 'ghost'} onClick={() => handleCategoryClick(cat)} data-api-unique-id='faqview-skeleton-with-logic-rbeaa29c66564bb77-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic' data-api-in-loop='1'>
                {CATEGORY_LABELS[cat]}
              </Button>
            </li>)}
        </ul>
      </nav>;
  };
  const renderFaqContent = () => {
    if (loading) {
      return <div data-api-unique-id='faqview-skeleton-with-logic-r827afb7b7ab473f9-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
          <Skeleton data-api-unique-id='faqview-skeleton-with-logic-r93810e7459313f39-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic' />
          <Skeleton data-api-unique-id='faqview-skeleton-with-logic-re9a7df7a48de0974-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic' />
          <Skeleton data-api-unique-id='faqview-skeleton-with-logic-rbe7dfa03b26ff294-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic' />
          <Skeleton data-api-unique-id='faqview-skeleton-with-logic-r5a1fc7646575a15a-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic' />
        </div>;
    }
    if (faqList.length === 0) {
      return <p data-api-unique-id='faqview-skeleton-with-logic-rb08d068e91700627-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>No questions found for this category at the moment.</p>;
    }
    return <Accordion type="multiple" data-api-unique-id='faqview-skeleton-with-logic-rcbc11ed2b2cc71d4-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
        {faqList.map((faq, index) => <AccordionItem key={faq.faq_id} value={faq.faq_id} data-api-unique-id='faqview-skeleton-with-logic-red73f627c5366e34-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic' data-api-in-loop='1'>
            <AccordionTrigger data-api-unique-id='faqview-skeleton-with-logic-r80a946a39f8ee008-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`faqList-${index}-faq_question`} data-api-map-var-name='faq'>
              {faq.faq_question}
            </AccordionTrigger>
            <AccordionContent data-api-unique-id='faqview-skeleton-with-logic-re685e763ef3795e6-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`faqList-${index}-faq_answer`} data-api-map-var-name='faq'>
              {faq.faq_answer}
            </AccordionContent>
          </AccordionItem>)}
      </Accordion>;
  };

  // ===== Main Render =====
  return <div data-api-unique-id='faqview-skeleton-with-logic-raba52efc0315df35-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
      {/* Section 1: Cinematic Hero Section */}
      <section data-api-unique-id='faqview-skeleton-with-logic-r6fba40dacb8e6f4b-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
        <nav aria-label="breadcrumb" data-api-unique-id='faqview-skeleton-with-logic-red4feeb729f2c77f-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
          <ol data-api-unique-id='faqview-skeleton-with-logic-r1fb8cb35bed8fa50-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
            <li data-api-unique-id='faqview-skeleton-with-logic-re244850a88a0e5af-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>Home</li>
            <li data-api-unique-id='faqview-skeleton-with-logic-r0894bde44bef16c6-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>FAQ</li>
          </ol>
        </nav>
        <div data-api-unique-id='faqview-skeleton-with-logic-r14834f796ea68ec8-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
          <h1 data-api-unique-id='faqview-skeleton-with-logic-ra53d4d66ddb58ded-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>Client Support & Inquiries</h1>
          <p data-api-unique-id='faqview-skeleton-with-logic-rdb7edc428da164b2-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>Everything you need to know to ensure a flawless Moroccan journey with our premium fleet.</p>
        </div>
      </section>

      {/* Section 2: FAQ Core Interface (Grid Layout) */}
      <section data-api-unique-id='faqview-skeleton-with-logic-ra3d7fc232cc74195-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
        {/* Left Column: Category Navigation Sidebar */}
        <aside data-api-unique-id='faqview-skeleton-with-logic-re75491142138664c-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
          {renderSidebarMenu()}
        </aside>

        {/* Right Column: Accordion Content Area */}
        <main data-api-unique-id='faqview-skeleton-with-logic-r0c92428e11845f5b-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
          <header data-api-unique-id='faqview-skeleton-with-logic-rc65ffd5cee86b3f9-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
            <h2 data-api-unique-id='faqview-skeleton-with-logic-r936513e0df1a23dd-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
              {currentCategory ? CATEGORY_LABELS[currentCategory] : ALL_QUESTIONS_LABEL}
            </h2>
          </header>
          {renderFaqContent()}
        </main>
      </section>

      {/* Section 3: Premium Concierge CTA Block */}
      <section data-api-unique-id='faqview-skeleton-with-logic-r8aeaa209b8773486-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
        <div data-api-unique-id='faqview-skeleton-with-logic-r954ed472b1c1ed7f-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
          <h2 data-api-unique-id='faqview-skeleton-with-logic-r6c5a0d89e8322ac1-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>Require specialized assistance?</h2>
          <p data-api-unique-id='faqview-skeleton-with-logic-r09f012ed827de146-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>Our dedicated concierge team is available around the clock to orchestrate your perfect Moroccan journey.</p>
          <Button size="lg" onClick={handleContactConcierge} data-api-unique-id='faqview-skeleton-with-logic-r3d3009b98515a9fb-s4081521638' data-api-unique-page-name='src/frontend/components/FaqView_skeleton_with_logic'>
            Contact Concierge
          </Button>
        </div>
      </section>
    </div>;
}