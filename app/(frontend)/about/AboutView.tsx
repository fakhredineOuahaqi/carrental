'use client'
import React from 'react';
import { Button } from "@/components/ui/button";
import EditableImg from "@/@base/EditableImg";
import { Check, Quote, Hexagon, Shield, Star, Award } from 'lucide-react';
import type { AboutState, AboutHandlers } from '@/frontend/hooks/useAbout';

interface Props {
    state: AboutState;
    handlers: AboutHandlers;
}

const NoiseOverlay = () => (
    <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
    />
);

export const AboutView = ({ state, handlers }: Props) => {
    const { loading, metrics, coreValues, advantages } = state;
    const { handleExploreFleet, handleContactConcierge } = handlers;

    const valueIcons = [Hexagon, Shield, Star, Award];

    return (
        <article className="w-full bg-[#080808] text-[#f5f5f5] font-body min-h-screen">
            {/* Hero Section */}
            <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Hero Introduction">
                <div className="absolute inset-0 z-0">
                    <EditableImg 
                        propKey="hero-bg"
                        keywords="luxury SUV Moroccan desert road dusk"
                        description="A cinematic, low-light image of a luxury SUV navigating a Moroccan desert road at dusk, seen through a frosted glassmorphism effect"
                        needLargeImage={true}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/60 to-[#080808]/90 backdrop-blur-[2px]" />
                </div>
                
                {/* Platinum Borders */}
                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#f5f5f5]/30 to-transparent z-10" />
                <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#f5f5f5]/30 to-transparent z-10" />

                <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-center text-center min-h-[70vh]">
                    <div className="font-body text-[#f5f5f5]/60 text-xs font-semibold tracking-[0.2em] uppercase mb-8 truncate w-full">
                        Home / About MoroRide
                    </div>
                    <h1 className="font-display text-[#d4af37] text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase mb-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] truncate w-full">
                        Redefining Luxury Mobility in Morocco.
                    </h1>
                    <p className="font-body text-[#f5f5f5] text-lg md:text-xl leading-relaxed w-full lg:w-8/12 mx-auto line-clamp-3 min-w-0">
                        We don’t just rent cars; we orchestrate seamless, high-octane automotive experiences across the stark beauty of Morocco. From bustling medinas to infinite desert horizons.
                    </p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Brand Origin Story">
                <NoiseOverlay />
                <div className="container mx-auto px-8 py-20 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className="flex flex-col space-y-6 w-full min-w-0">
                            <div className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] truncate w-full">
                                THE JOURNEY
                            </div>
                            <h2 className="font-header text-[#f5f5f5] text-3xl md:text-4xl font-bold tracking-tight truncate w-full">
                                Born from a Passion for Perfection.
                            </h2>
                            <div className="flex flex-col space-y-4">
                                <p className="text-[#888888] text-base leading-relaxed line-clamp-4 min-w-0">
                                    Founded by automotive enthusiasts with deep roots in Moroccan hospitality, MoroRide emerged from a simple realization: the extraordinary landscapes of Morocco demand equally extraordinary vehicles.
                                </p>
                                <p className="text-[#888888] text-base leading-relaxed line-clamp-4 min-w-0">
                                    We bypassed the utilitarian approach of standard rental fleets to curate a collection of premium, meticulously maintained machines designed to command respect and deliver absolute comfort.
                                </p>
                            </div>
                        </div>
                        <div className="w-full">
                            <div className="relative w-full aspect-[4/3] rounded-lg shadow-[0_32px_64px_-16px_#000000cc] bg-[#111111] overflow-hidden group">
                                <EditableImg 
                                    propKey="story-img"
                                    keywords="Polished metallic luxury sedan parked Moroccan palace midnight"
                                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Metrics Strip Section */}
            <section className="w-full relative overflow-hidden bg-[#050505]">
                <NoiseOverlay />
                <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-[#080808] pointer-events-none z-0" />
                
                <div className="container mx-auto px-8 py-20 relative z-10">
                    {loading && (
                        <div className="w-full flex justify-center items-center py-8">
                            <div className="w-8 h-8 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin" />
                        </div>
                    )}
                    
                    {!loading && metrics.length === 0 && (
                        <div className="w-full flex justify-center text-[#888888] font-body text-sm tracking-[0.2em] uppercase py-8 truncate">
                            Performance metrics unavailable
                        </div>
                    )}

                    {!loading && metrics.length > 0 && (
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 w-full">
                            {metrics.map((metric, index) => (
                                <div key={index} className="flex flex-col items-center justify-center text-center space-y-2 w-full min-w-0 p-4">
                                    <strong className="font-body text-4xl md:text-5xl font-extrabold text-[#f5f5f5] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] truncate w-full">
                                        {metric.value}
                                    </strong>
                                    <span className="font-body text-[#888888] text-xs md:text-sm uppercase tracking-[0.1em] font-semibold truncate w-full">
                                        {metric.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Core Values Section */}
            <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Brand Core Values">
                <NoiseOverlay />
                <div className="container mx-auto px-8 py-20 flex flex-col items-center relative z-10">
                    <h2 className="font-header text-[#f5f5f5] text-3xl md:text-4xl font-bold tracking-tight uppercase mb-12 md:mb-16 text-center w-full truncate">
                        The Pillars of Prestige
                    </h2>
                    
                    <div className="w-full bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] rounded-lg p-6 md:p-12 lg:p-16 relative overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-12 w-full">
                            {coreValues.map((item, index) => {
                                const Icon = valueIcons[index % valueIcons.length];
                                return (
                                    <article 
                                        key={index} 
                                        className="flex flex-col space-y-4 group p-6 rounded-lg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#111111]/60 hover:bg-[#111111] hover:scale-[1.02] hover:brightness-110 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)] w-full min-w-0"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.5)] mb-2 flex-shrink-0">
                                            <Icon className="w-6 h-6" strokeWidth={1.5} />
                                        </div>
                                        <h3 className="font-header text-[#f5f5f5] text-xl font-semibold truncate w-full">
                                            {item.title}
                                        </h3>
                                        <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-3 min-w-0 flex-1">
                                            {item.description}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Advantages Section */}
            <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Service Advantages">
                <NoiseOverlay />
                <div className="container mx-auto px-8 py-20 flex flex-col relative z-10">
                    <h2 className="font-header text-[#d4af37] text-3xl md:text-4xl font-bold tracking-tight uppercase text-center w-full truncate mb-16 md:mb-20">
                        The MoroRide Advantage
                    </h2>
                    
                    <div className="flex flex-col space-y-20 lg:space-y-32 w-full">
                        {/* Row 1 */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
                            <div className="w-full">
                                <div className="relative w-full aspect-square md:aspect-[4/3] rounded-lg shadow-[0_32px_64px_-16px_#000000cc] bg-[#111111] overflow-hidden group">
                                    <EditableImg 
                                        propKey="advantage-booking"
                                        keywords="Close-up hands holding luxury car keys blurred dashboard"
                                        className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-8 w-full min-w-0">
                                <h3 className="font-header text-[#f5f5f5] text-2xl md:text-3xl font-bold truncate w-full">
                                    Frictionless Acquisition.
                                </h3>
                                <ul className="flex flex-col space-y-5 w-full">
                                    {advantages.booking.map((item, index) => (
                                        <li key={index} className="flex items-start space-x-4 w-full min-w-0">
                                            <div className="w-8 h-8 rounded-full bg-[#1a1a1a]/80 text-[#d4af37] flex-shrink-0 flex items-center justify-center mt-0.5">
                                                <Check className="w-4 h-4" strokeWidth={2} />
                                            </div>
                                            <span className="font-body text-[#e0e0e0] text-base md:text-lg leading-relaxed line-clamp-2 min-w-0 flex-1">
                                                {item}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Row 2 */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
                            <div className="flex flex-col space-y-8 w-full min-w-0 order-2 lg:order-1">
                                <h3 className="font-header text-[#f5f5f5] text-2xl md:text-3xl font-bold truncate w-full">
                                    Engineered for Peace of Mind.
                                </h3>
                                <ul className="flex flex-col space-y-5 w-full">
                                    {advantages.driving.map((item, index) => (
                                        <li key={index} className="flex items-start space-x-4 w-full min-w-0">
                                            <div className="w-8 h-8 rounded-full bg-[#1a1a1a]/80 text-[#d4af37] flex-shrink-0 flex items-center justify-center mt-0.5">
                                                <Check className="w-4 h-4" strokeWidth={2} />
                                            </div>
                                            <span className="font-body text-[#e0e0e0] text-base md:text-lg leading-relaxed line-clamp-2 min-w-0 flex-1">
                                                {item}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="w-full order-1 lg:order-2">
                                <div className="relative w-full aspect-square md:aspect-[4/3] rounded-lg shadow-[0_32px_64px_-16px_#000000cc] bg-[#111111] overflow-hidden group">
                                    <EditableImg 
                                        propKey="advantage-driving"
                                        keywords="Wide shot luxury 4x4 winding mountain road Atlas Mountains"
                                        className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brand Promise Section */}
            <section className="w-full relative overflow-hidden bg-[#050505]" data-controller-name="Executive Promise">
                <NoiseOverlay />
                <div className="container mx-auto px-8 py-24 flex flex-col items-center justify-center text-center relative z-10 min-h-[50vh]">
                    <Quote className="w-16 h-16 text-[#d4af37]/20 mb-8" strokeWidth={1} />
                    <blockquote className="font-header text-[#f5f5f5] text-xl md:text-2xl lg:text-3xl leading-relaxed md:leading-tight font-medium w-full lg:w-10/12 mx-auto line-clamp-6 min-w-0">
                        "Whether you are a discerning tourist seeking the romance of the desert or an executive requiring absolute discretion and punctuality in Casablanca, our promise remains unwavering: Flawless execution, exceptional machinery, and an experience that transcends the ordinary."
                    </blockquote>
                    <cite className="font-body text-[#d4af37] text-sm md:text-base font-bold tracking-[0.15em] uppercase mt-10 truncate w-full not-italic">
                        — The MoroRide Executive Team
                    </cite>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Booking Call to Action">
                <div className="container mx-auto px-8 py-24 relative z-10 w-full">
                    <div className="w-full relative overflow-hidden rounded-lg shadow-[0_32px_64px_-16px_#000000cc] bg-[#0a0a0a99] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] p-10 md:p-16 lg:p-24 flex flex-col items-center text-center min-w-0">
                        
                        {/* Background for CTA Container */}
                        <div className="absolute inset-0 z-0">
                            <EditableImg 
                                propKey="cta-bg"
                                keywords="glowing taillight receding dark shadow detail"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-[#080808]/85 backdrop-blur-[8px]" />
                        </div>

                        <div className="relative z-10 flex flex-col items-center w-full">
                            <h2 className="font-header text-[#f5f5f5] text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tight mb-6 truncate w-full">
                                Ready to Command the Road?
                            </h2>
                            <p className="font-body text-[#888888] text-base md:text-lg mb-12 w-full lg:w-8/12 mx-auto line-clamp-3 min-w-0">
                                Select your machine and begin your Moroccan journey today, or reach out to our concierge for bespoke requests.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 w-full">
                                <Button 
                                    onClick={handleExploreFleet}
                                    className="bg-[#d4af37] text-[#080808] hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] border-none rounded-sm px-8 py-6 md:py-8 font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 w-full sm:w-auto h-auto text-sm md:text-base truncate"
                                >
                                    Explore The Fleet
                                </Button>
                                <Button 
                                    onClick={handleContactConcierge}
                                    className="bg-transparent text-[#f5f5f5] border border-[#2a2a2a] hover:bg-[#1a1a1a] hover:border-transparent rounded-sm px-8 py-6 md:py-8 font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 w-full sm:w-auto h-auto text-sm md:text-base truncate"
                                >
                                    Contact Concierge
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </article>
    );
}
