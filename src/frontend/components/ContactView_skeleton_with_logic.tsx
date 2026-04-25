'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Contact } from '@/frontend/route-params';
import type { SubmitContactInquiryInput, InquiryStatus } from '@/frontend/actions/Contact';
import { submitContactInquiry } from '@/frontend/actions/Contact';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// ===== 枚举映射 =====
const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  UNREAD: 'Unread',
  READ: 'Read'
};
export default function ContactPage() {
  // ===== 页面入参 =====
  const searchParams = useSearchParams();
  const params = Contact.getParams(searchParams);

  // ===== State =====
  const [formData, setFormData] = useState<SubmitContactInquiryInput>({
    name: '',
    email: '',
    phone: '',
    subject: params.subject || '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ===== Effects =====
  useEffect(() => {
    if (params.subject && !formData.subject) {
      setFormData(prev => ({
        ...prev,
        subject: params.subject
      }));
    }
  }, [params, formData.subject]);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof SubmitContactInquiryInput,>(field: K, value: SubmitContactInquiryInput[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (error) {
      setError(null);
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setIsSuccess(false);
    try {
      await submitContactInquiry(formData);
      setIsSuccess(true);
      toast.success('Inquiry sent successfully');
    } catch (err: any) {
      const errorMessage = err?.message || 'An unexpected error occurred. Please try again.';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== Render =====
  return <main data-api-unique-id='contactview-skeleton-with-logic-rae8f4b4f675fc960-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
      <header data-api-unique-id='contactview-skeleton-with-logic-r362982e9d9619a6d-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
        <nav data-api-unique-id='contactview-skeleton-with-logic-r1572f95cb8d5363e-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
          <span data-api-unique-id='contactview-skeleton-with-logic-r1dce80f501d37dcd-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Home</span>
          <span data-api-unique-id='contactview-skeleton-with-logic-rbf95ca935dd24527-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>/</span>
          <span data-api-unique-id='contactview-skeleton-with-logic-r35c3934584868d85-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Contact Us</span>
        </nav>
        <h1 data-api-unique-id='contactview-skeleton-with-logic-r33f4aaa3c222f085-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Command Your Journey.</h1>
        <p data-api-unique-id='contactview-skeleton-with-logic-r47fbb830badb0afd-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Reach out to our dedicated concierge team to orchestrate your premium Moroccan rental experience.</p>
      </header>

      <section data-api-unique-id='contactview-skeleton-with-logic-r90c757a087fa3bd5-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
        <article data-api-unique-id='contactview-skeleton-with-logic-rd011cfbb07b24193-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
          <div data-api-unique-id='contactview-skeleton-with-logic-rc491ff0e822751f3-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
            <h3 data-api-unique-id='contactview-skeleton-with-logic-r6e791500c6147c81-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Headquarters</h3>
            <p data-api-unique-id='contactview-skeleton-with-logic-r0aef804dc555fb00-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Casablanca / Marrakech, Morocco</p>
          </div>
          <div data-api-unique-id='contactview-skeleton-with-logic-r53a032bf9b9e498b-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
            <h3 data-api-unique-id='contactview-skeleton-with-logic-r45c5373a53654b31-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>24/7 Concierge</h3>
            <p data-api-unique-id='contactview-skeleton-with-logic-r47f4b922f2aae2fd-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>+212 500 000 000</p>
          </div>
          <div data-api-unique-id='contactview-skeleton-with-logic-r7a2eadad37ba33e4-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
            <h3 data-api-unique-id='contactview-skeleton-with-logic-r0b179cd96452fdd1-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Email</h3>
            <p data-api-unique-id='contactview-skeleton-with-logic-rb133e7ad663fc010-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>concierge@mororide.com</p>
          </div>
          <div data-api-unique-id='contactview-skeleton-with-logic-ra6ee39aed0e7e8bb-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
            <h3 data-api-unique-id='contactview-skeleton-with-logic-r7dcba961c94c4e49-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Availability</h3>
            <p data-api-unique-id='contactview-skeleton-with-logic-r360457661f3e7cb5-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Monday - Sunday: 24/7 Premium Support</p>
          </div>
        </article>

        <form onSubmit={handleSubmit} data-api-unique-id='contactview-skeleton-with-logic-r9db0f41c14eef31d-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
          <fieldset disabled={isSubmitting || isSuccess} data-api-unique-id='contactview-skeleton-with-logic-r89be80196688e0e5-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
            <legend data-api-unique-id='contactview-skeleton-with-logic-rd2a06e0db2a2eb13-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Send a Secure Inquiry</legend>

            <div data-api-unique-id='contactview-skeleton-with-logic-r5780784660bdf051-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
              <label htmlFor="name" data-api-unique-id='contactview-skeleton-with-logic-rd40c37d3005c956d-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Full Name</label>
              <Input id="name" placeholder="Enter your full name" value={formData.name} onChange={e => handleFormFieldChange('name', e.target.value)} data-api-unique-id='contactview-skeleton-with-logic-r7980844e26cf1728-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='contactview-skeleton-with-logic-r7f8d903667c40ce3-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
              <label htmlFor="email" data-api-unique-id='contactview-skeleton-with-logic-r686b7a08a5748dd0-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Email Address</label>
              <Input id="email" type="email" placeholder="Enter your email address" value={formData.email} onChange={e => handleFormFieldChange('email', e.target.value)} data-api-unique-id='contactview-skeleton-with-logic-r88e24b45f64b2a1e-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='contactview-skeleton-with-logic-r04dffa2225d6a474-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
              <label htmlFor="phone" data-api-unique-id='contactview-skeleton-with-logic-r98e92f2eede880a9-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Phone Number (Optional)</label>
              <Input id="phone" type="tel" placeholder="Enter your phone number" value={formData.phone || ''} onChange={e => handleFormFieldChange('phone', e.target.value)} data-api-unique-id='contactview-skeleton-with-logic-rb2bd1a0ee6473829-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='contactview-skeleton-with-logic-r96cb76da33773884-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
              <label htmlFor="subject" data-api-unique-id='contactview-skeleton-with-logic-r09f7cffd893816db-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Subject</label>
              <Input id="subject" placeholder="Enter inquiry subject" value={formData.subject} onChange={e => handleFormFieldChange('subject', e.target.value)} data-api-unique-id='contactview-skeleton-with-logic-r4eab43d5b7f5e630-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='contactview-skeleton-with-logic-r59280370e2b2ebd4-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
              <label htmlFor="message" data-api-unique-id='contactview-skeleton-with-logic-r7b0794c85e23e432-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Message</label>
              <Textarea id="message" placeholder="Detail your request..." value={formData.message} onChange={e => handleFormFieldChange('message', e.target.value)} data-api-unique-id='contactview-skeleton-with-logic-rb1c31fd89a681f26-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='contactview-skeleton-with-logic-r0c655bf103cf94f0-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
              <Button type="submit" disabled={isSubmitting || isSuccess} data-api-unique-id='contactview-skeleton-with-logic-rca84d03da8310470-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
                Submit Inquiry
              </Button>
            </div>

            {error && <div data-api-unique-id='contactview-skeleton-with-logic-rb796dcf871c82945-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
                <strong data-api-unique-id='contactview-skeleton-with-logic-re22686e630d51444-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Error:</strong> {error}
              </div>}

            {isSuccess && <div data-api-unique-id='contactview-skeleton-with-logic-ra87e0cd9324f9705-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
                <strong data-api-unique-id='contactview-skeleton-with-logic-r833d68824eb8d4c0-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Success: Inquiry Sent.</strong> Our concierge team will review your request and contact you shortly.
              </div>}
          </fieldset>
        </form>
      </section>

      <section data-api-unique-id='contactview-skeleton-with-logic-r6bb67c7bf214c705-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
        <header data-api-unique-id='contactview-skeleton-with-logic-rad0b36c802709c7b-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
          <h2 data-api-unique-id='contactview-skeleton-with-logic-r0cd96ceb74bed4fa-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Global Presence</h2>
        </header>
        <article data-api-unique-id='contactview-skeleton-with-logic-r8bfcf96ed522ad4f-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
          <div data-api-unique-id='contactview-skeleton-with-logic-ra3347bb82b77a561-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
            <h3 data-api-unique-id='contactview-skeleton-with-logic-r72ad054e4126052e-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Morocco Operations Hub</h3>
            <ul data-api-unique-id='contactview-skeleton-with-logic-r28a758168ebfd541-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>
              <li data-api-unique-id='contactview-skeleton-with-logic-rb34d78d0ab622bf2-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Casablanca</li>
              <li data-api-unique-id='contactview-skeleton-with-logic-re5bfbdde20ec8a12-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Marrakech</li>
              <li data-api-unique-id='contactview-skeleton-with-logic-r7ca17ace5b0285c5-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Tangier</li>
              <li data-api-unique-id='contactview-skeleton-with-logic-r2190dc9f906f7afc-s3751325069' data-api-unique-page-name='src/frontend/components/ContactView_skeleton_with_logic'>Rabat</li>
            </ul>
          </div>
        </article>
      </section>
    </main>;
}