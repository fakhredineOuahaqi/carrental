'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { CustomerRegister, CustomerLogin, CustomerDashboard, CustomerBookingDetail } from '@/frontend/route-params';
import { registerCustomer, submitDraftBooking } from '@/frontend/actions/CustomerRegister';
import { useUserSession } from '@/tools/FrontendSession';
import { toast } from 'sonner';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
export default function CustomerRegisterPage() {
  const router = useRouter();
  const {
    set
  } = useUserSession();

  // ===== State =====
  const [formData, setFormData] = useState({
    account: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== Handlers =====
  const handleChange = <K extends keyof typeof formData,>(field: K, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleSubmit = useCallback(async () => {
    if (!formData.account || !formData.email || !formData.password || !formData.confirmPassword) {
      toast.warning('Please fill out all mandatory registration fields.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.warning('The confirmed password does not match.');
      return;
    }
    try {
      setIsSubmitting(true);

      // 1. Execute Registration
      const regRes = await registerCustomer({
        register_account: formData.account,
        register_email: formData.email,
        register_password: formData.password
      });

      // 2. Persist Authenticated Session
      set({
        token: regRes.token,
        user_id: regRes.member_id,
        username: regRes.member_account,
        role: 'CUSTOMER'
      });
      toast.success('Your secure profile has been successfully initialized.');

      // 3. Draft Booking Verification Flow
      const draftDataRaw = localStorage.getItem('booking_draft_data');
      if (draftDataRaw) {
        try {
          const parsedDraft = JSON.parse(draftDataRaw);
          if (parsedDraft.carId && parsedDraft.pickupLocationId && parsedDraft.dropoffLocationId && parsedDraft.pickupDate && parsedDraft.returnDate) {
            const draftRes = await submitDraftBooking({
              booking_carId: parsedDraft.carId,
              booking_pickupLocationId: parsedDraft.pickupLocationId,
              booking_dropoffLocationId: parsedDraft.dropoffLocationId,
              booking_pickupDate: parsedDraft.pickupDate,
              booking_returnDate: parsedDraft.returnDate
            });
            localStorage.removeItem('booking_draft_data');
            toast.success('Your pending booking has been confirmed under your new profile.');
            CustomerBookingDetail.navigateWithBookingId(router, {
              bookingId: draftRes.booking_id
            });
            return;
          }
        } catch (draftErr) {
          console.error("Draft booking recovery parsing error", draftErr);
          toast.error("Could not recover your temporary vehicle request.");
        }
      }

      // Default Redirection Process
      CustomerDashboard.navigateTo(router);
    } catch (error: any) {
      console.error(error);
      // Let the framework catch generic API errors, we solely reset loading capability if blocked
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, set, router]);

  // ===== Render =====
  return <main data-api-unique-id='customerregisterview-skeleton-with-logic-r19be4c27f318baa5-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
      <section data-api-unique-id='customerregisterview-skeleton-with-logic-r7d36b3c94c830848-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
        <header data-api-unique-id='customerregisterview-skeleton-with-logic-rffbf9fefa3604a7d-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
          <div data-api-unique-id='customerregisterview-skeleton-with-logic-r5960b8cd02273e23-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
            {/* Minimalist brand mark placeholder */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="48" height="48" data-api-unique-id='customerregisterview-skeleton-with-logic-r81e6808a8c7b7276-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
              <path d="M12 2L2 22h20L12 2z" data-api-unique-id='customerregisterview-skeleton-with-logic-r954abb177b68f4df-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic' />
            </svg>
          </div>
          <h1 data-api-unique-id='customerregisterview-skeleton-with-logic-r7ed35991e43e0a84-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>COMMENCE YOUR JOURNEY</h1>
          <p data-api-unique-id='customerregisterview-skeleton-with-logic-ref8c809d36af6e13-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>Create your secure profile to unlock MoroRide's premier fleet and exclusive automotive experiences.</p>
        </header>

        <form onSubmit={e => e.preventDefault()} data-api-unique-id='customerregisterview-skeleton-with-logic-r6126e1834f4a4edf-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
          <fieldset data-api-unique-id='customerregisterview-skeleton-with-logic-r14b3ad4585d7536f-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
            <legend data-api-unique-id='customerregisterview-skeleton-with-logic-r5363b8b035c888ba-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>Instrument Cluster</legend>
            
            <div data-api-unique-id='customerregisterview-skeleton-with-logic-rdf8fc4c0fdfe399a-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
              <label data-api-unique-id='customerregisterview-skeleton-with-logic-r7554798193972c14-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>Account Username</label>
              <Input type="text" placeholder="Unique Identifier" value={formData.account} onChange={e => handleChange('account', e.target.value)} disabled={isSubmitting} data-api-unique-id='customerregisterview-skeleton-with-logic-rf927dc5e2bd7c96b-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='customerregisterview-skeleton-with-logic-rcd31ebb1936ef314-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
              <label data-api-unique-id='customerregisterview-skeleton-with-logic-rf81857a1989bc873-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>Email Address</label>
              <Input type="email" placeholder="Communication Channel" value={formData.email} onChange={e => handleChange('email', e.target.value)} disabled={isSubmitting} data-api-unique-id='customerregisterview-skeleton-with-logic-r9d846b4264a9872c-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='customerregisterview-skeleton-with-logic-r3118b023d5164ff1-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
              <label data-api-unique-id='customerregisterview-skeleton-with-logic-r9ed67db1d70bbcb8-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>Password</label>
              <Input type="password" placeholder="Security Phrase" value={formData.password} onChange={e => handleChange('password', e.target.value)} disabled={isSubmitting} data-api-unique-id='customerregisterview-skeleton-with-logic-rc3cb0b10c5ab6968-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='customerregisterview-skeleton-with-logic-rb5f49b017e1ccdbb-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
              <label data-api-unique-id='customerregisterview-skeleton-with-logic-r0fdb3e5c1537347f-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>Confirm Password</label>
              <Input type="password" placeholder="Verify Security Phrase" value={formData.confirmPassword} onChange={e => handleChange('confirmPassword', e.target.value)} disabled={isSubmitting} data-api-unique-id='customerregisterview-skeleton-with-logic-r4202f083cbefb696-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic' />
            </div>
          </fieldset>

          <aside data-api-unique-id='customerregisterview-skeleton-with-logic-r4c22e10e306af03c-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
            <Button type="submit" onClick={handleSubmit} disabled={isSubmitting} data-api-unique-id='customerregisterview-skeleton-with-logic-r362b805260cbbbc2-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
              {isSubmitting ? "PROCESSING..." : "INITIALIZE PROFILE"}
            </Button>

            <div data-api-unique-id='customerregisterview-skeleton-with-logic-rf31d9ae7ec029e5d-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" data-api-unique-id='customerregisterview-skeleton-with-logic-rbbf857d38984f92f-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" data-api-unique-id='customerregisterview-skeleton-with-logic-r941d636940f70e98-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'></rect>
                <path d="M7 11V7a5 5 0 0110 0v4" data-api-unique-id='customerregisterview-skeleton-with-logic-rcab54ab40b4fee55-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'></path>
              </svg>
              <span data-api-unique-id='customerregisterview-skeleton-with-logic-r272e1524ddab99b2-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>256-bit Encrypted Connection</span>
            </div>
          </aside>
        </form>

        <footer data-api-unique-id='customerregisterview-skeleton-with-logic-re1376b791e025d43-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
          <p data-api-unique-id='customerregisterview-skeleton-with-logic-ree743a3eec9ca52d-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>Already hold the keys?</p>
          <Button variant="link" onClick={() => CustomerLogin.navigateToDefault(router)} disabled={isSubmitting} data-api-unique-id='customerregisterview-skeleton-with-logic-r8ab60acbd0c9791a-s549719040' data-api-unique-page-name='src/frontend/components/CustomerRegisterView_skeleton_with_logic'>
            Access Your Dashboard
          </Button>
        </footer>
      </section>
    </main>;
}