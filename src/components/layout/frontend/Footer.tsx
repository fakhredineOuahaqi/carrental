import React from 'react';
import Link from 'next/link';
import { Car, MapPin, Phone, Mail, Github, Twitter, Linkedin, Facebook } from 'lucide-react';
export default function Footer() {
  return <footer className="w-full relative bg-background pt-16 pb-8 border-t border-border flex flex-col">
      {/* Visual Decorative Layer: Optional subtle grain for premium feel */}
      <div className="absolute inset-0 bg-cinematic-grain opacity-[0.02] pointer-events-none" />

      <div className="container mx-auto px-8 w-full flex-1 relative z-10">
        {/* Main Footer Matrix Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand & About */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-2.5 group w-fit">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                <Car className="w-5 h-5 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <span className="font-header font-bold tracking-tight text-2xl text-foreground">
                Moro<span className="text-primary">Ride</span>
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-xs font-body text-sm/6">
              Experience the ultimate journey across Morocco. Premium car rentals with seamless booking, comfort, and reliability.
            </p>
            <Link href="/about" className="text-primary font-semibold text-sm hover:text-accent transition-colors duration-300 w-fit mt-2 flex items-center gap-1 group">
              Discover Our Story
              <span className="block w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-header text-xs font-bold uppercase tracking-[0.2em] text-foreground/50">
              Explore
            </h3>
            <ul className="flex flex-col gap-3.5">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium">Home</Link>
              </li>
              <li>
                <Link href="/fleet" className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium">Our Fleet</Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium">Services</Link>
              </li>
              <li>
                <Link href="/locations" className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium">Locations</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Support & Resources */}
          <div className="flex flex-col gap-6">
            <h3 className="font-header text-xs font-bold uppercase tracking-[0.2em] text-foreground/50">
              Support
            </h3>
            <ul className="flex flex-col gap-3.5">
              <li>
                 <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium">Travel Blog</Link>
              </li>
              <li>
                 <Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium">Help & FAQ</Link>
              </li>
              <li>
                 <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Matrix (Enhanced) */}
          <div className="flex flex-col gap-6">
             <h3 className="font-header text-xs font-bold uppercase tracking-[0.2em] text-foreground/50">
               Contact Info
             </h3>
             <ul className="flex flex-col gap-5">
               <li className="flex items-start gap-3.5 group">
                 <MapPin className="w-5 h-5 text-primary/60 mt-0.5 transition-colors group-hover:text-primary" />
                 <span className="text-muted-foreground text-sm leading-relaxed group-hover:text-foreground transition-colors duration-300">
                   123 Avenue Hassan II,<br />Casablanca 20000, Morocco
                 </span>
               </li>
               <li className="flex items-center gap-3.5 group">
                 <Phone className="w-5 h-5 text-primary/60 transition-colors group-hover:text-primary" />
                 <span className="text-muted-foreground text-sm group-hover:text-foreground transition-colors duration-300">+212 522 00 00 00</span>
               </li>
               <li className="flex items-center gap-3.5 group">
                 <Mail className="w-5 h-5 text-primary/60 transition-colors group-hover:text-primary" />
                 <span className="text-muted-foreground text-sm group-hover:text-foreground transition-colors duration-300">support@mororide.com</span>
               </li>
             </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-px bg-border/50 mb-8" />

        {/* Bottom Bar: Copyright & Social */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-muted-foreground/60 text-xs tracking-wide text-center md:text-left font-body">
            © {new Date().getFullYear()} <span className="text-foreground/80 font-semibold">MoroRide</span>. All rights reserved. Premium Car Rental Services.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="https://twitter.com/mororide_rental" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/60 hover:text-primary transition-all duration-300 hover:-translate-y-1" aria-label="X (Twitter)">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/MoroRideCarRental/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/60 hover:text-primary transition-all duration-300 hover:-translate-y-1" aria-label="Facebook">
               <Facebook className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/company/mororide-car-rental/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/60 hover:text-primary transition-all duration-300 hover:-translate-y-1" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://github.com/mororide-dev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/60 hover:text-primary transition-all duration-300 hover:-translate-y-1" aria-label="Github">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>;
}
