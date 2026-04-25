'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Fleet, Contact } from '@/frontend/route-params';
import type { TrustMetric } from '@/frontend/actions/About';
import { getAboutPageData } from '@/frontend/actions/About';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

// ===== 常量数据预定义 =====
const CORE_VALUES = [{
  title: "Absolute Reliability",
  description: "Every engine analyzed, every leather seat conditioned before the keys touch your hand."
}, {
  title: "Transparent Elegance",
  description: "Clear pricing in Euros. No complex clauses, just straightforward, honest premium service."
}, {
  title: "Local Mastery",
  description: "Deep knowledge of Moroccan terrain, offering bespoke routing advice for the ultimate drive."
}, {
  title: "Uncompromised Quality",
  description: "Only the latest models, featuring top-tier trims, advanced driver assistance, and flawless interiors."
}];
const ADVANTAGES = {
  booking: ["Seamless digital booking engine.", "Instant confirmation of specific models.", "Flexible VIP airport pickup & hotel return."],
  driving: ["Rigorous multi-point maintenance protocol.", "Comprehensive premium insurance coverage.", "Immediate roadside assistance, anywhere in Morocco."]
};
export default function AboutPage() {
  const router = useRouter();

  // ===== State =====
  const [loading, setLoading] = useState<boolean>(true);
  const [metrics, setMetrics] = useState<TrustMetric[]>([]);

  // ===== Effects =====
  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getAboutPageData();
        if (mounted) {
          setMetrics(data.metrics);
        }
      } catch (error) {
        if (mounted) {
          toast.error("Failed to load about page information.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };
    fetchData();
    return () => {
      mounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleExploreFleet = () => {
    Fleet.navigateToDefault(router);
  };
  const handleContactConcierge = () => {
    Contact.navigateToDefault(router);
  };

  // ===== Render =====
  return <article data-api-unique-id='aboutview-skeleton-with-logic-rc288862c080bf382-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
      {/* Hero Section */}
      <section data-api-unique-id='aboutview-skeleton-with-logic-r06abf63fd92af6d7-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
        <div data-api-unique-id='aboutview-skeleton-with-logic-rb1c3ecffefa3dddf-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
          <span data-api-unique-id='aboutview-skeleton-with-logic-rcf8ac81754ce22cc-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>Home / About MoroRide</span>
        </div>
        <h1 data-api-unique-id='aboutview-skeleton-with-logic-r7b3be31dca358e9b-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>Redefining Luxury Mobility in Morocco.</h1>
        <p data-api-unique-id='aboutview-skeleton-with-logic-r599d1a98bd159f8c-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>We don’t just rent cars; we orchestrate seamless, high-octane automotive experiences across the stark beauty of Morocco. From bustling medinas to infinite desert horizons.</p>
      </section>

      {/* Our Story Section */}
      <section data-api-unique-id='aboutview-skeleton-with-logic-rfd3ec4f2e4d793e4-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
        <div data-api-unique-id='aboutview-skeleton-with-logic-r113fccba2f40f411-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
          <h2 data-api-unique-id='aboutview-skeleton-with-logic-r9463373dc3dd8efe-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>THE JOURNEY</h2>
          <h3 data-api-unique-id='aboutview-skeleton-with-logic-r3259cd59e37976b4-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>Born from a Passion for Perfection.</h3>
          <p data-api-unique-id='aboutview-skeleton-with-logic-r541dc62d942b6bae-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>Founded by automotive enthusiasts with deep roots in Moroccan hospitality, MoroRide emerged from a simple realization: the extraordinary landscapes of Morocco demand equally extraordinary vehicles.</p>
          <p data-api-unique-id='aboutview-skeleton-with-logic-r909a553b9377aa6b-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>We bypassed the utilitarian approach of standard rental fleets to curate a collection of premium, meticulously maintained machines designed to command respect and deliver absolute comfort.</p>
        </div>
        <div data-api-unique-id='aboutview-skeleton-with-logic-r96caeb5b04936c93-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
          <img alt="Polished metallic luxury sedan parked under the glowing arches of a Moroccan palace at midnight" data-api-unique-id='aboutview-skeleton-with-logic-r15eb2b2115bd48c9-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic' />
        </div>
      </section>

      {/* Trust Metrics Strip Section */}
      <section data-api-unique-id='aboutview-skeleton-with-logic-r2e24825312c67217-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
        {loading && <p data-api-unique-id='aboutview-skeleton-with-logic-r8bd8919c32fc659a-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>Loading metrics...</p>}
        {!loading && metrics.length === 0 && <p data-api-unique-id='aboutview-skeleton-with-logic-r7e6465ef0cdaf2d8-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>No metrics data available.</p>}
        {!loading && metrics.length > 0 && <div data-api-unique-id='aboutview-skeleton-with-logic-rbeb202d33a71f459-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
            {metrics.map((metric, index) => <div key={index} data-api-unique-id='aboutview-skeleton-with-logic-r9152a6e7fe671c70-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic' data-api-in-loop='1'>
                <strong data-api-unique-id='aboutview-skeleton-with-logic-r996f5e3e451e693b-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`metrics-${index}-value`} data-api-map-var-name='metric'>{metric.value}</strong>
                <span data-api-unique-id='aboutview-skeleton-with-logic-r399d73e2031cebf1-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`metrics-${index}-label`} data-api-map-var-name='metric'>{metric.label}</span>
              </div>)}
          </div>}
      </section>

      {/* Core Values Section */}
      <section data-api-unique-id='aboutview-skeleton-with-logic-rd8d5577f898db1ea-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
        <h2 data-api-unique-id='aboutview-skeleton-with-logic-r5bdd800922475d22-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>The Pillars of Prestige</h2>
        <div data-api-unique-id='aboutview-skeleton-with-logic-r62ee2a7be6bee4eb-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
          {CORE_VALUES.map((item, index) => <article key={index} data-api-unique-id='aboutview-skeleton-with-logic-r86118d020bd68dee-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic' data-api-in-loop='1'>
              <h3 data-api-unique-id='aboutview-skeleton-with-logic-r69fa09e8d937a2b5-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`CORE_VALUES-${index}-title`} data-api-map-var-name='item'>{item.title}</h3>
              <p data-api-unique-id='aboutview-skeleton-with-logic-r967a7941a3ae0fba-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`CORE_VALUES-${index}-description`} data-api-map-var-name='item'>{item.description}</p>
            </article>)}
        </div>
      </section>

      {/* Advantages Section */}
      <section data-api-unique-id='aboutview-skeleton-with-logic-r0278aee622d34ac3-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
        <h2 data-api-unique-id='aboutview-skeleton-with-logic-r39cc13c1f3fdafb2-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>The MoroRide Advantage</h2>
        
        {/* Row 1 */}
        <div data-api-unique-id='aboutview-skeleton-with-logic-rbeaaa622f6f90f6e-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
          <img alt="Close-up of hands holding luxury car keys against a blurred dashboard" data-api-unique-id='aboutview-skeleton-with-logic-r71977b0e95d6ae28-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic' />
          <div data-api-unique-id='aboutview-skeleton-with-logic-rac37e573635f48bd-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
            <h3 data-api-unique-id='aboutview-skeleton-with-logic-rf0264705c36716fd-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>Frictionless Acquisition.</h3>
            <ul data-api-unique-id='aboutview-skeleton-with-logic-r2a16124096792eb0-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
              {ADVANTAGES.booking.map((item, index) => <li key={index} data-api-unique-id='aboutview-skeleton-with-logic-r98b9d08890814e4b-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`ADVANTAGES.booking-${index}-$item`} data-api-map-var-name='item'>{item}</li>)}
            </ul>
          </div>
        </div>

        {/* Row 2 */}
        <div data-api-unique-id='aboutview-skeleton-with-logic-r3426ca40b4dfe068-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
          <div data-api-unique-id='aboutview-skeleton-with-logic-r95da1b08b1d96e03-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
            <h3 data-api-unique-id='aboutview-skeleton-with-logic-ra7c104fd5c496d66-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>Engineered for Peace of Mind.</h3>
            <ul data-api-unique-id='aboutview-skeleton-with-logic-ra88515f75be5ff6b-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
              {ADVANTAGES.driving.map((item, index) => <li key={index} data-api-unique-id='aboutview-skeleton-with-logic-rb8cf3cdd3d4662f8-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`ADVANTAGES.driving-${index}-$item`} data-api-map-var-name='item'>{item}</li>)}
            </ul>
          </div>
          <img alt="Wide shot of a luxury 4x4 cutting through a winding mountain road near the Atlas Mountains" data-api-unique-id='aboutview-skeleton-with-logic-r9bda0ba72466c610-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic' />
        </div>
      </section>

      {/* Brand Promise Section */}
      <section data-api-unique-id='aboutview-skeleton-with-logic-rc4ea0ed979b0c9f7-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
        <blockquote data-api-unique-id='aboutview-skeleton-with-logic-r98aad363a400da79-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
          "Whether you are a discerning tourist seeking the romance of the desert or an executive requiring absolute discretion and punctuality in Casablanca, our promise remains unwavering: Flawless execution, exceptional machinery, and an experience that transcends the ordinary."
        </blockquote>
        <cite data-api-unique-id='aboutview-skeleton-with-logic-rd3b41b9622506bae-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>— The MoroRide Executive Team</cite>
      </section>

      {/* Final CTA Section */}
      <section data-api-unique-id='aboutview-skeleton-with-logic-r7fd6f423f7c39f94-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
        <h2 data-api-unique-id='aboutview-skeleton-with-logic-rdd88202eacac14db-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>Ready to Command the Road?</h2>
        <p data-api-unique-id='aboutview-skeleton-with-logic-r4aacde59eadd13fa-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>Select your machine and begin your Moroccan journey today, or reach out to our concierge for bespoke requests.</p>
        <div data-api-unique-id='aboutview-skeleton-with-logic-r46ff328301142319-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
          <Button onClick={handleExploreFleet} data-api-unique-id='aboutview-skeleton-with-logic-r151fdca41e6e3fbb-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
            Explore The Fleet
          </Button>
          <Button variant="outline" onClick={handleContactConcierge} data-api-unique-id='aboutview-skeleton-with-logic-rcd042dbbee0dbc27-s4205896431' data-api-unique-page-name='src/frontend/components/AboutView_skeleton_with_logic'>
            Contact Concierge
          </Button>
        </div>
      </section>
    </article>;
}