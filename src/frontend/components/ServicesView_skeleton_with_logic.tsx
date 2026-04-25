'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Services, Fleet, Contact } from '@/frontend/route-params';
import type { ServiceItem, ServiceStatus } from '@/frontend/actions/Services';
import { getActiveServiceList } from '@/frontend/actions/Services';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

// ===== 枚举映射 =====
const SERVICE_STATUS_LABELS: Record<ServiceStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
export default function ServicesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    serviceSlug
  } = Services.getParams(searchParams);

  // ===== State =====
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // ===== Handlers =====
  const loadServices = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getActiveServiceList({});
      setServices(data.list);
    } catch (error) {
      toast.error('Failed to load services.');
    } finally {
      setIsLoading(false);
    }
  }, []);
  const handleServiceClick = useCallback((slug: string) => {
    Contact.navigateWithSubject(router, {
      subject: slug
    });
  }, [router]);
  const handleExploreFleetClick = useCallback(() => {
    Fleet.navigateToDefault(router);
  }, [router]);
  const handleContactConciergeClick = useCallback(() => {
    Contact.navigateToDefault(router);
  }, [router]);

  // ===== Effects =====
  useEffect(() => {
    loadServices();
  }, [loadServices]);
  useEffect(() => {
    if (!isLoading && serviceSlug) {
      const targetElement = document.getElementById(serviceSlug);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  }, [isLoading, serviceSlug]);

  // ===== Render =====
  return <main data-api-unique-id='servicesview-skeleton-with-logic-r4efaf2194203ef59-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
      {/* 1. Hero Section */}
      <section data-api-unique-id='servicesview-skeleton-with-logic-rbdd04b530aae4772-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
        <nav data-api-unique-id='servicesview-skeleton-with-logic-r45b033541606d469-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
          <span data-api-unique-id='servicesview-skeleton-with-logic-r230989d7fc25d3d6-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>Home</span>
          <span data-api-unique-id='servicesview-skeleton-with-logic-rc645b99c62a5aa7f-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>/</span>
          <span data-api-unique-id='servicesview-skeleton-with-logic-r22ca9021d7481f2a-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>Services</span>
        </nav>
        <h1 data-api-unique-id='servicesview-skeleton-with-logic-r768ac6237268f86c-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>UNCOMPROMISING LUXURY & CHAUFFEUR SERVICES</h1>
        <p data-api-unique-id='servicesview-skeleton-with-logic-r019ba897258dde4c-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>Elevate your Moroccan journey with our premium fleet, dedicated chauffeurs, and bespoke travel solutions tailored to the highest standards.</p>
      </section>

      {/* 2. Premium Services Grid Section */}
      <section data-api-unique-id='servicesview-skeleton-with-logic-rf2f06717a4534b55-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
        <h2 data-api-unique-id='servicesview-skeleton-with-logic-rc2c97bde14ecf7fa-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>Our Premium Services</h2>
        
        {isLoading && <div data-api-unique-id='servicesview-skeleton-with-logic-rff876e5fe31e084b-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>Loading premium services...</div>}

        {!isLoading && services.length === 0 && <div data-api-unique-id='servicesview-skeleton-with-logic-r1652db43002e300f-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>No active services available at the moment.</div>}

        {!isLoading && services.length > 0 && <div data-api-unique-id='servicesview-skeleton-with-logic-r16bec3623e5961d1-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
            {services.map((service, index) => <article key={service.service_id} id={service.service_slug} data-api-unique-id='servicesview-skeleton-with-logic-r515e3a27262ad381-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1'>
                <header data-api-unique-id='servicesview-skeleton-with-logic-r37d68d3c713bf02f-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1'>
                  {service.service_imageUrl && <img src={service.service_imageUrl} alt={service.service_title} data-api-unique-id='servicesview-skeleton-with-logic-r6db5640810fe61ac-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1' />}
                  {service.service_iconUrl && <div data-api-unique-id='servicesview-skeleton-with-logic-r8e4b32fe8e0b217e-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1'>
                      <img src={service.service_iconUrl} alt={`${service.service_title} icon`} data-api-unique-id='servicesview-skeleton-with-logic-r862fcf0edd9e339a-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1' />
                    </div>}
                </header>
                
                <div data-api-unique-id='servicesview-skeleton-with-logic-rffb25ed4b878c420-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1'>
                  <h3 data-api-unique-id='servicesview-skeleton-with-logic-r2275f4ea266ac869-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`services-${index}-service_title`} data-api-map-var-name='service'>{service.service_title}</h3>
                  <p data-api-unique-id='servicesview-skeleton-with-logic-r0220ca75721e622e-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`services-${index}-service_description`} data-api-map-var-name='service'>{service.service_description}</p>
                  
                  {service.service_benefitsJson?.items && service.service_benefitsJson.items.length > 0 && <ul data-api-unique-id='servicesview-skeleton-with-logic-r7e496a31876a3fb3-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1'>
                      {service.service_benefitsJson.items.map((benefit, index1) => <li key={index1} data-api-unique-id='servicesview-skeleton-with-logic-re6d0005a70d58942-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1'>
                          <span data-api-unique-id='servicesview-skeleton-with-logic-r1ec62e2740028e20-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1'>✓</span>
                          <span data-api-unique-id='servicesview-skeleton-with-logic-r8be07169929a550a-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`services-${index}-service.service_benefitsJson.items-${index1}-$item`} data-api-map-var-name='benefit'>{benefit}</span>
                        </li>)}
                    </ul>}
                </div>

                <footer data-api-unique-id='servicesview-skeleton-with-logic-r3ffa6da17f4d961e-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1'>
                  <Button onClick={() => handleServiceClick(service.service_slug)} data-api-unique-id='servicesview-skeleton-with-logic-r14676ded792fced1-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic' data-api-in-loop='1'>
                    Book Service
                  </Button>
                </footer>
              </article>)}
          </div>}
      </section>

      {/* 3. Service Highlights Strip */}
      <section data-api-unique-id='servicesview-skeleton-with-logic-rde351c442155cfd8-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
        <div data-api-unique-id='servicesview-skeleton-with-logic-r9222132fae7cbf51-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
          <article data-api-unique-id='servicesview-skeleton-with-logic-r6763c5a45b859234-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
            <span data-api-unique-id='servicesview-skeleton-with-logic-r83308661c3a396d4-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>📅</span>
            <h3 data-api-unique-id='servicesview-skeleton-with-logic-r5752cef1ade2edf7-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>Seamless Scheduling</h3>
            <p data-api-unique-id='servicesview-skeleton-with-logic-r73ccbf6b7f65c2e5-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>24/7 delivery and collection across all major Moroccan airports and luxury hotels.</p>
          </article>
          
          <article data-api-unique-id='servicesview-skeleton-with-logic-rb5334d35a5c3edfb-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
            <span data-api-unique-id='servicesview-skeleton-with-logic-r8992456c5a648e12-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>🗺️</span>
            <h3 data-api-unique-id='servicesview-skeleton-with-logic-rcbbb05faa5e5d5e5-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>Kingdom-Wide Access</h3>
            <p data-api-unique-id='servicesview-skeleton-with-logic-rd45162009e640ede-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>From the bustling streets of Marrakech to the serene dunes of Merzouga.</p>
          </article>
          
          <article data-api-unique-id='servicesview-skeleton-with-logic-rbcd72707e063ed63-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
            <span data-api-unique-id='servicesview-skeleton-with-logic-rdf783fb088aeef9d-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>🛡️</span>
            <h3 data-api-unique-id='servicesview-skeleton-with-logic-r561f60c0f1103098-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>White-Glove Support</h3>
            <p data-api-unique-id='servicesview-skeleton-with-logic-r855674ed05a869a1-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>Dedicated concierge desk and roadside assistance for absolute peace of mind.</p>
          </article>
        </div>
      </section>

      {/* 4. Final Conversion Banner */}
      <section data-api-unique-id='servicesview-skeleton-with-logic-r9e009929dc06cedb-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
        <div data-api-unique-id='servicesview-skeleton-with-logic-r9d26237ab6b03d67-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
          <h2 data-api-unique-id='servicesview-skeleton-with-logic-rf063d86a241aa890-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>CURATE YOUR MOROCCAN EXPERIENCE</h2>
          <p data-api-unique-id='servicesview-skeleton-with-logic-r8a4f83801d2568d9-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>Select your ultimate driving machine or allow our concierge to design a bespoke transport itinerary.</p>
          <div data-api-unique-id='servicesview-skeleton-with-logic-ra96c4e36444ab266-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
            <Button variant="default" onClick={handleExploreFleetClick} data-api-unique-id='servicesview-skeleton-with-logic-rd133d39ea88e7638-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
              View Fleet
            </Button>
            <Button variant="outline" onClick={handleContactConciergeClick} data-api-unique-id='servicesview-skeleton-with-logic-r8209e018ea05560b-s99114702' data-api-unique-page-name='src/frontend/components/ServicesView_skeleton_with_logic'>
              Contact
            </Button>
          </div>
        </div>
      </section>
    </main>;
}