'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Car, Menu, X, LogOut, LayoutDashboard, Bookmark, Settings } from 'lucide-react';
import { useUserSession } from '@/tools/FrontendSession';

// 扁平化导航配置
const MAIN_NAV_ITEMS = [{
  label: 'Home',
  href: '/'
}, {
  label: 'Fleet',
  href: '/fleet'
}, {
  label: 'Services',
  href: '/services'
}, {
  label: 'Locations',
  href: '/locations'
}, {
  label: 'About',
  href: '/about'
}, {
  label: 'Blog',
  href: '/blog'
}, {
  label: 'FAQ',
  href: '/faq'
}, {
  label: 'Contact',
  href: '/contact'
}];
const CUSTOMER_MENU_ITEMS = [{
  label: 'Dashboard',
  href: '/customerdashboard',
  icon: LayoutDashboard
}, {
  label: 'My Bookings',
  href: '/customerbookings',
  icon: Bookmark
}, {
  label: 'Profile',
  href: '/customerprofile',
  icon: Settings
}];
export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    token,
    role,
    reset
  } = useUserSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isCustomer = !!token && role === 'CUSTOMER';

  // 路由切换时收起移动端菜单
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const handleLogout = () => {
    reset();
    router.push('/');
  };

  // 校验当前路由是否处于激活状态（兼容子路径嵌套）
  const isActiveRoute = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };
  return <nav className="sticky top-0 z-50 h-[60px] min-h-[60px] max-h-[60px] w-full border-b border-border bg-background transition-colors duration-300">
      <div className="container mx-auto px-8 w-full h-full flex items-center justify-between">
        
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
          <div className="p-1.5 bg-primary/10 rounded-sm transition-colors group-hover:bg-primary/20">
            <Car className="w-5 h-5 text-primary transition-transform duration-300 group-hover:scale-110" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter text-foreground">
            MORO<span className="text-primary">RIDE</span>
          </span>
        </Link>

        {/* Center: Main Navigation (Desktop) */}
        <div className="hidden lg:flex flex-1 min-w-0 justify-center px-4 h-full">
          <ul className="flex items-center gap-1 xl:gap-2 h-full flex-nowrap min-w-0">
            {MAIN_NAV_ITEMS.map((item, index) => {
            const active = isActiveRoute(item.href);
            return <li key={item.href} className="flex flex-shrink min-w-0 h-full">
                  <Link href={item.href} className={`flex items-center h-full px-4 text-[13px] uppercase tracking-widest transition-all duration-200 truncate whitespace-nowrap hover:text-primary ${active ? 'font-bold text-primary border-b-2 border-primary' : 'font-medium text-muted-foreground border-b-2 border-transparent'}`}>
                    {item.label}
                  </Link>
                </li>;
          })}
          </ul>
        </div>

        {/* Right: User Menu (Desktop) */}
        <div className="hidden lg:flex items-center flex-shrink-0 gap-6">
          {!isCustomer ? <div className="flex items-center gap-4">
              <Link href="/customerlogin" className="text-sm font-semibold text-foreground hover:text-primary transition-colors duration-200">
                Login
              </Link>
              <Link href="/customerregister" className="px-5 py-2 bg-primary text-primary-foreground text-sm font-bold rounded-sm shadow-glow hover:bg-accent hover:shadow-none transition-all duration-300">
                Register
              </Link>
            </div> : <div className="flex items-center gap-5">
              {CUSTOMER_MENU_ITEMS.map((item, index) => <Link key={item.href} href={item.href} className={`flex items-center gap-1.5 text-sm transition-colors duration-200 hover:text-primary ${isActiveRoute(item.href) ? 'font-bold text-primary' : 'text-foreground/90'}`}>
                  <item.icon className="w-4 h-4" />
                  <span className="truncate max-w-[100px]">{item.label}</span>
                </Link>)}
              <button onClick={handleLogout} className="flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-sm text-sm font-medium hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-all duration-200">
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>}
        </div>

        {/* Mobile Hamburger Button */}
        <button className="lg:hidden flex items-center justify-center p-2 rounded-md flex-shrink-0 text-foreground hover:bg-muted transition-colors" onClick={toggleMobileMenu} aria-label="Toggle menu">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown (Solid Background for Visibility) */}
      {isMobileMenuOpen && <div className="absolute top-[60px] left-0 w-full shadow-card-lg border-t border-border flex flex-col bg-card lg:hidden animate-float-up-reveal">
          <div className="flex flex-col p-6 gap-1">
            {MAIN_NAV_ITEMS.map((item, index) => <Link key={item.href} href={item.href} className={`p-3 rounded-md text-sm tracking-widest uppercase transition-colors ${isActiveRoute(item.href) ? 'font-bold text-primary bg-primary/5' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}>
                {item.label}
              </Link>)}
            
            <div className="h-px w-full my-4 bg-border" />
            
            {!isCustomer ? <div className="flex flex-col gap-3">
                 <Link href="/customerlogin" className="p-3 w-full text-center font-semibold border border-border rounded-sm hover:bg-muted transition-colors">
                  Login
                </Link>
                <Link href="/customerregister" className="p-3 w-full text-center font-bold bg-primary text-primary-foreground rounded-sm hover:bg-accent transition-colors">
                  Register
                </Link>
              </div> : <div className="flex flex-col gap-1">
                 {CUSTOMER_MENU_ITEMS.map((item, index) => <Link key={item.href} href={item.href} className={`flex items-center gap-3 p-3 rounded-md transition-colors ${isActiveRoute(item.href) ? 'font-bold text-primary bg-primary/5' : 'text-muted-foreground hover:text-foreground'}`}>
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>)}
                  <button onClick={handleLogout} className="flex items-center gap-3 p-3 rounded-md w-full text-left text-destructive font-medium hover:bg-destructive/10 transition-colors">
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
               </div>}
          </div>
        </div>}
    </nav>;
}
