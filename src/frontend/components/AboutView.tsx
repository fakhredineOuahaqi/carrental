'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import EditableImg from "@/@base/EditableImg";
import { Check, Quote, Hexagon, Shield, Star, Award } from 'lucide-react';
import type { AboutState, AboutHandlers } from '@/frontend/hooks/useAbout';
interface Props {
  state: AboutState;
  handlers: AboutHandlers;
}
const NoiseOverlay = () => <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" style={{
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
}} data-api-unique-id="aboutview-rb2c917d7cb33fe38-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />;
export const AboutView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    metrics,
    coreValues,
    advantages
  } = state;
  const {
    handleExploreFleet,
    handleContactConcierge
  } = handlers;
  const valueIcons = [Hexagon, Shield, Star, Award];
  return <article className="w-full bg-[#080808] text-[#f5f5f5] font-body min-h-screen" data-api-unique-id="aboutview-r0ea2f3004950c6f8-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
            {/* Hero Section */}
            <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Hero Introduction" data-api-unique-id="aboutview-r475cbff9a8bc4b5b-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                <div className="absolute inset-0 z-0" data-api-unique-id="aboutview-r0c65f00e7eb61504-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                    <EditableImg propKey="hero-bg" keywords="luxury SUV Moroccan desert road dusk" description="A cinematic, low-light image of a luxury SUV navigating a Moroccan desert road at dusk, seen through a frosted glassmorphism effect" needLargeImage={true} className="w-full h-full object-cover" data-api-unique-id="aboutview-r7bfcff8e06a8de6b-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/60 to-[#080808]/90 backdrop-blur-[2px]" data-api-unique-id="aboutview-rdf1f16ee0c6f1f8e-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                </div>
                
                {/* Platinum Borders */}
                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#f5f5f5]/30 to-transparent z-10" data-api-unique-id="aboutview-r33d0935051bee552-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#f5f5f5]/30 to-transparent z-10" data-api-unique-id="aboutview-rf9d0469490030da1-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />

                <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-center text-center min-h-[70vh]" data-api-unique-id="aboutview-rd01f984dcb92f375-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                    <div className="font-body text-[#f5f5f5]/60 text-xs font-semibold tracking-[0.2em] uppercase mb-8 truncate w-full" data-api-unique-id="aboutview-re13e7258ff55d953-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                        Home / About MoroRide
                    </div>
                    <h1 className="font-display text-[#d4af37] text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase mb-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] truncate w-full" data-api-unique-id="aboutview-rf50f82245f2393ca-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                        Redefining Luxury Mobility in Morocco.
                    </h1>
                    <p className="font-body text-[#f5f5f5] text-lg md:text-xl leading-relaxed w-full lg:w-8/12 mx-auto line-clamp-3 min-w-0" data-api-unique-id="aboutview-re7562cbe8120897d-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                        We don’t just rent cars; we orchestrate seamless, high-octane automotive experiences across the stark beauty of Morocco. From bustling medinas to infinite desert horizons.
                    </p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Brand Origin Story" data-api-unique-id="aboutview-r2648a544d319aa87-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                <NoiseOverlay data-api-unique-id="aboutview-ra396d8b1152f2438-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                <div className="container mx-auto px-8 py-20 relative z-10" data-api-unique-id="aboutview-rc4a40db96c5f6775-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center" data-api-unique-id="aboutview-rbd53055dca098168-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                        <div className="flex flex-col space-y-6 w-full min-w-0" data-api-unique-id="aboutview-rf351d6867665f0ab-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                            <div className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] truncate w-full" data-api-unique-id="aboutview-r7ac7fc8def77c237-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                THE JOURNEY
                            </div>
                            <h2 className="font-header text-[#f5f5f5] text-3xl md:text-4xl font-bold tracking-tight truncate w-full" data-api-unique-id="aboutview-r38faa6b849bd95c0-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                Born from a Passion for Perfection.
                            </h2>
                            <div className="flex flex-col space-y-4" data-api-unique-id="aboutview-r350c2ffcbca712dd-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                <p className="text-[#888888] text-base leading-relaxed line-clamp-4 min-w-0" data-api-unique-id="aboutview-rf62bc13332b0ad6a-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                    Founded by automotive enthusiasts with deep roots in Moroccan hospitality, MoroRide emerged from a simple realization: the extraordinary landscapes of Morocco demand equally extraordinary vehicles.
                                </p>
                                <p className="text-[#888888] text-base leading-relaxed line-clamp-4 min-w-0" data-api-unique-id="aboutview-r2e35e684dad62079-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                    We bypassed the utilitarian approach of standard rental fleets to curate a collection of premium, meticulously maintained machines designed to command respect and deliver absolute comfort.
                                </p>
                            </div>
                        </div>
                        <div className="w-full" data-api-unique-id="aboutview-r5bdfa41bfe8f4ff9-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                            <div className="relative w-full aspect-[4/3] rounded-lg shadow-[0_32px_64px_-16px_#000000cc] bg-[#111111] overflow-hidden group" data-api-unique-id="aboutview-r885bbc0e704a5231-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                <EditableImg propKey="story-img" keywords="Polished metallic luxury sedan parked Moroccan palace midnight" className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="aboutview-rf3a54094df3a0308-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Metrics Strip Section */}
            <section className="w-full relative overflow-hidden bg-[#050505]" data-api-unique-id="aboutview-r156a4f572825f04c-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                <NoiseOverlay data-api-unique-id="aboutview-rb3942bd02d5c7100-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-[#080808] pointer-events-none z-0" data-api-unique-id="aboutview-r1ca394f064857cd0-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                
                <div className="container mx-auto px-8 py-20 relative z-10" data-api-unique-id="aboutview-r1a9c58a2f9304b2d-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                    {loading && <div className="w-full flex justify-center items-center py-8" data-api-unique-id="aboutview-reaf96c09182b56fe-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                            <div className="w-8 h-8 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin" data-api-unique-id="aboutview-r848b95f4aa2947fd-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                        </div>}
                    
                    {!loading && metrics.length === 0 && <div className="w-full flex justify-center text-[#888888] font-body text-sm tracking-[0.2em] uppercase py-8 truncate" data-api-unique-id="aboutview-r018c3cfadc1f3d4e-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                            Performance metrics unavailable
                        </div>}

                    {!loading && metrics.length > 0 && <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 w-full" data-api-unique-id="aboutview-r03327f1d5709ad45-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                            {metrics.map((metric, index) => <div key={index} className="flex flex-col items-center justify-center text-center space-y-2 w-full min-w-0 p-4" data-api-unique-id="aboutview-rd6788daa5b80727c-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1">
                                    <strong className="font-body text-4xl md:text-5xl font-extrabold text-[#f5f5f5] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] truncate w-full" data-api-unique-id="aboutview-r224ccf500703bd11-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1" data-api-bind-info={`metrics-${index}-value`} data-api-map-var-name='metric'>
                                        {metric.value}
                                    </strong>
                                    <span className="font-body text-[#888888] text-xs md:text-sm uppercase tracking-[0.1em] font-semibold truncate w-full" data-api-unique-id="aboutview-r7fe8001d3d77b927-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1" data-api-bind-info={`metrics-${index}-label`} data-api-map-var-name='metric'>
                                        {metric.label}
                                    </span>
                                </div>)}
                        </div>}
                </div>
            </section>

            {/* Core Values Section */}
            <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Brand Core Values" data-api-unique-id="aboutview-r0d42376a6fa8b8eb-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                <NoiseOverlay data-api-unique-id="aboutview-ra90152ef253fe134-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                <div className="container mx-auto px-8 py-20 flex flex-col items-center relative z-10" data-api-unique-id="aboutview-r99f9d77560059c87-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                    <h2 className="font-header text-[#f5f5f5] text-3xl md:text-4xl font-bold tracking-tight uppercase mb-12 md:mb-16 text-center w-full truncate" data-api-unique-id="aboutview-r0995e8841a4f72ae-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                        The Pillars of Prestige
                    </h2>
                    
                    <div className="w-full bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] rounded-lg p-6 md:p-12 lg:p-16 relative overflow-hidden" data-api-unique-id="aboutview-r6abb6252a8d38467-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-12 w-full" data-api-unique-id="aboutview-rd24d5b49850e964f-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                            {coreValues.map((item, index) => {
              const Icon = valueIcons[index % valueIcons.length];
              return <article key={index} className="flex flex-col space-y-4 group p-6 rounded-lg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#111111]/60 hover:bg-[#111111] hover:scale-[1.02] hover:brightness-110 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)] w-full min-w-0" data-api-unique-id="aboutview-r506109d49bcffadc-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1">
                                        <div className="w-12 h-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.5)] mb-2 flex-shrink-0" data-api-unique-id="aboutview-r00b0124b5635fd4a-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1">
                                            <Icon className="w-6 h-6" strokeWidth={1.5} data-api-unique-id="aboutview-r83808ed9bb9ba3da-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1" />
                                        </div>
                                        <h3 className="font-header text-[#f5f5f5] text-xl font-semibold truncate w-full" data-api-unique-id="aboutview-rd3153061f0a1f724-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1" data-api-bind-info={`coreValues-${index}-title`} data-api-map-var-name='item'>
                                            {item.title}
                                        </h3>
                                        <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-3 min-w-0 flex-1" data-api-unique-id="aboutview-rb1941a8d8bb254e8-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1" data-api-bind-info={`coreValues-${index}-description`} data-api-map-var-name='item'>
                                            {item.description}
                                        </p>
                                    </article>;
            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Advantages Section */}
            <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Service Advantages" data-api-unique-id="aboutview-r57ba23a2cfebb542-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                <NoiseOverlay data-api-unique-id="aboutview-rffbb443018758cca-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                <div className="container mx-auto px-8 py-20 flex flex-col relative z-10" data-api-unique-id="aboutview-rfdcc5f03601a99c5-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                    <h2 className="font-header text-[#d4af37] text-3xl md:text-4xl font-bold tracking-tight uppercase text-center w-full truncate mb-16 md:mb-20" data-api-unique-id="aboutview-r5882a0ea3b701b2e-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                        The MoroRide Advantage
                    </h2>
                    
                    <div className="flex flex-col space-y-20 lg:space-y-32 w-full" data-api-unique-id="aboutview-r43311354df55657a-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                        {/* Row 1 */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full" data-api-unique-id="aboutview-r7e204b7138f326c6-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                            <div className="w-full" data-api-unique-id="aboutview-rcb8e6bbc7bb726da-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                <div className="relative w-full aspect-square md:aspect-[4/3] rounded-lg shadow-[0_32px_64px_-16px_#000000cc] bg-[#111111] overflow-hidden group" data-api-unique-id="aboutview-ra0670854f40862bc-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                    <EditableImg propKey="advantage-booking" keywords="Close-up hands holding luxury car keys blurred dashboard" className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="aboutview-r0fb17a07ddcc71fe-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-8 w-full min-w-0" data-api-unique-id="aboutview-re45ce25c635aecd5-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                <h3 className="font-header text-[#f5f5f5] text-2xl md:text-3xl font-bold truncate w-full" data-api-unique-id="aboutview-r9bd9edec21847fd9-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                    Frictionless Acquisition.
                                </h3>
                                <ul className="flex flex-col space-y-5 w-full" data-api-unique-id="aboutview-r58998a69c74a93b3-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                    {advantages.booking.map((item, index) => <li key={index} className="flex items-start space-x-4 w-full min-w-0" data-api-unique-id="aboutview-r11ff3a64e88575d1-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1">
                                            <div className="w-8 h-8 rounded-full bg-[#1a1a1a]/80 text-[#d4af37] flex-shrink-0 flex items-center justify-center mt-0.5" data-api-unique-id="aboutview-ra8da89d119f05bc9-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1">
                                                <Check className="w-4 h-4" strokeWidth={2} data-api-unique-id="aboutview-rb30646c85a4752a3-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1" />
                                            </div>
                                            <span className="font-body text-[#e0e0e0] text-base md:text-lg leading-relaxed line-clamp-2 min-w-0 flex-1" data-api-unique-id="aboutview-r7395ebc394b4dcdd-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1" data-api-bind-info={`advantages.booking-${index}-$item`} data-api-map-var-name='item'>
                                                {item}
                                            </span>
                                        </li>)}
                                </ul>
                            </div>
                        </div>

                        {/* Row 2 */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full" data-api-unique-id="aboutview-r4b0d2c1a21444d48-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                            <div className="flex flex-col space-y-8 w-full min-w-0 order-2 lg:order-1" data-api-unique-id="aboutview-r78e3fb55ad045a9c-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                <h3 className="font-header text-[#f5f5f5] text-2xl md:text-3xl font-bold truncate w-full" data-api-unique-id="aboutview-r53df264c1edd3d72-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                    Engineered for Peace of Mind.
                                </h3>
                                <ul className="flex flex-col space-y-5 w-full" data-api-unique-id="aboutview-r8171cbd0a067e127-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                    {advantages.driving.map((item, index) => <li key={index} className="flex items-start space-x-4 w-full min-w-0" data-api-unique-id="aboutview-r75f5d7da2e657131-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1">
                                            <div className="w-8 h-8 rounded-full bg-[#1a1a1a]/80 text-[#d4af37] flex-shrink-0 flex items-center justify-center mt-0.5" data-api-unique-id="aboutview-r4c46cd10318c0ef4-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1">
                                                <Check className="w-4 h-4" strokeWidth={2} data-api-unique-id="aboutview-r2e98e4df0714c6d0-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1" />
                                            </div>
                                            <span className="font-body text-[#e0e0e0] text-base md:text-lg leading-relaxed line-clamp-2 min-w-0 flex-1" data-api-unique-id="aboutview-ra98fc9e82cf04e89-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" data-api-in-loop="1" data-api-bind-info={`advantages.driving-${index}-$item`} data-api-map-var-name='item'>
                                                {item}
                                            </span>
                                        </li>)}
                                </ul>
                            </div>
                            <div className="w-full order-1 lg:order-2" data-api-unique-id="aboutview-r1119c1581a141301-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                <div className="relative w-full aspect-square md:aspect-[4/3] rounded-lg shadow-[0_32px_64px_-16px_#000000cc] bg-[#111111] overflow-hidden group" data-api-unique-id="aboutview-r2826a0826836cbb6-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                    <EditableImg propKey="advantage-driving" keywords="Wide shot luxury 4x4 winding mountain road Atlas Mountains" className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="aboutview-red23b41f15edd34d-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brand Promise Section */}
            <section className="w-full relative overflow-hidden bg-[#050505]" data-controller-name="Executive Promise" data-api-unique-id="aboutview-reedc66563acdaf9d-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                <NoiseOverlay data-api-unique-id="aboutview-r9c8dc8050d4ba8b0-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                <div className="container mx-auto px-8 py-24 flex flex-col items-center justify-center text-center relative z-10 min-h-[50vh]" data-api-unique-id="aboutview-r78e1df76a732cdd3-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                    <Quote className="w-16 h-16 text-[#d4af37]/20 mb-8" strokeWidth={1} data-api-unique-id="aboutview-r1b079a076b78213e-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                    <blockquote className="font-header text-[#f5f5f5] text-xl md:text-2xl lg:text-3xl leading-relaxed md:leading-tight font-medium w-full lg:w-10/12 mx-auto line-clamp-6 min-w-0" data-api-unique-id="aboutview-r766555c2836a4202-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                        "Whether you are a discerning tourist seeking the romance of the desert or an executive requiring absolute discretion and punctuality in Casablanca, our promise remains unwavering: Flawless execution, exceptional machinery, and an experience that transcends the ordinary."
                    </blockquote>
                    <cite className="font-body text-[#d4af37] text-sm md:text-base font-bold tracking-[0.15em] uppercase mt-10 truncate w-full not-italic" data-api-unique-id="aboutview-r48d45c23a74f3e6c-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                        — The MoroRide Executive Team
                    </cite>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Booking Call to Action" data-api-unique-id="aboutview-r790b49f2e14ba81e-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                <div className="container mx-auto px-8 py-24 relative z-10 w-full" data-api-unique-id="aboutview-r4a2ac92852b3793e-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                    <div className="w-full relative overflow-hidden rounded-lg shadow-[0_32px_64px_-16px_#000000cc] bg-[#0a0a0a99] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] p-10 md:p-16 lg:p-24 flex flex-col items-center text-center min-w-0" data-api-unique-id="aboutview-race633bf4666d070-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                        
                        {/* Background for CTA Container */}
                        <div className="absolute inset-0 z-0" data-api-unique-id="aboutview-r21777b17c3c43404-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                            <EditableImg propKey="cta-bg" keywords="glowing taillight receding dark shadow detail" className="w-full h-full object-cover" data-api-unique-id="aboutview-rd4fd8f1c92cb4f43-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                            <div className="absolute inset-0 bg-[#080808]/85 backdrop-blur-[8px]" data-api-unique-id="aboutview-r0316cb049edb5e69-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView" />
                        </div>

                        <div className="relative z-10 flex flex-col items-center w-full" data-api-unique-id="aboutview-r872acd188287ba26-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                            <h2 className="font-header text-[#f5f5f5] text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tight mb-6 truncate w-full" data-api-unique-id="aboutview-r629f7ce490fa3ddf-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                Ready to Command the Road?
                            </h2>
                            <p className="font-body text-[#888888] text-base md:text-lg mb-12 w-full lg:w-8/12 mx-auto line-clamp-3 min-w-0" data-api-unique-id="aboutview-r451b496e8bc7479f-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                Select your machine and begin your Moroccan journey today, or reach out to our concierge for bespoke requests.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 w-full" data-api-unique-id="aboutview-re9acb0abb69ef8cd-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                <Button onClick={handleExploreFleet} className="bg-[#d4af37] text-[#080808] hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] border-none rounded-sm px-8 py-6 md:py-8 font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 w-full sm:w-auto h-auto text-sm md:text-base truncate" data-api-unique-id="aboutview-rab6e9c6c64d8db8d-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                    Explore The Fleet
                                </Button>
                                <Button onClick={handleContactConcierge} className="bg-transparent text-[#f5f5f5] border border-[#2a2a2a] hover:bg-[#1a1a1a] hover:border-transparent rounded-sm px-8 py-6 md:py-8 font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 w-full sm:w-auto h-auto text-sm md:text-base truncate" data-api-unique-id="aboutview-r42f0111ed35a4671-s1224050931" data-api-unique-page-name="src/frontend/components/AboutView">
                                    Contact Concierge
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </article>;
};