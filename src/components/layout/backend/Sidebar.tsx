'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogIn, UserPlus, LayoutDashboard, CalendarDays, Users, MessageSquare, Car, ListTree, MapPin, Briefcase, FileText, HelpCircle, Star, User, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdminSession } from '@/tools/BackendSession';

// 扁平化菜单配置结构
const MENU_ITEMS = [
// GUEST
{
  id: 'B01',
  title: 'Admin Login',
  route: '/adminlogin',
  icon: LogIn,
  group: 'Guest',
  requireAdmin: false
}, {
  id: 'B02',
  title: 'Admin Register',
  route: '/adminregister',
  icon: UserPlus,
  group: 'Guest',
  requireAdmin: false
},
// ADMIN - Core
{
  id: 'B03',
  title: 'Dashboard',
  route: '/admindashboard',
  icon: LayoutDashboard,
  group: 'Core',
  requireAdmin: true
},
// ADMIN - Operations
{
  id: 'B07',
  title: 'Bookings',
  route: '/bookingmanagement',
  icon: CalendarDays,
  group: 'Operations',
  requireAdmin: true
}, {
  id: 'B09',
  title: 'Customers',
  route: '/customermanagement',
  icon: Users,
  group: 'Operations',
  requireAdmin: true
}, {
  id: 'B14',
  title: 'Inquiries',
  route: '/contactinquirymanagement',
  icon: MessageSquare,
  group: 'Operations',
  requireAdmin: true
},
// ADMIN - Fleet & Locations
{
  id: 'B04',
  title: 'Cars',
  route: '/carmanagement',
  icon: Car,
  group: 'Fleet & Locations',
  requireAdmin: true
}, {
  id: 'B05',
  title: 'Car Categories',
  route: '/carcategorymanagement',
  icon: ListTree,
  group: 'Fleet & Locations',
  requireAdmin: true
}, {
  id: 'B06',
  title: 'Locations',
  route: '/locationmanagement',
  icon: MapPin,
  group: 'Fleet & Locations',
  requireAdmin: true
},
// ADMIN - Content Management
{
  id: 'B10',
  title: 'Services',
  route: '/servicemanagement',
  icon: Briefcase,
  group: 'Content Management',
  requireAdmin: true
}, {
  id: 'B13',
  title: 'Blog Articles',
  route: '/blogarticlemanagement',
  icon: FileText,
  group: 'Content Management',
  requireAdmin: true
}, {
  id: 'B11',
  title: 'FAQs',
  route: '/faqmanagement',
  icon: HelpCircle,
  group: 'Content Management',
  requireAdmin: true
}, {
  id: 'B12',
  title: 'Testimonials',
  route: '/testimonialmanagement',
  icon: Star,
  group: 'Content Management',
  requireAdmin: true
}];
export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  // 状态与权限
  const {
    token,
    username,
    reset
  } = useAdminSession();
  const isAdmin = !!token;
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // 过滤当前角色可见的菜单项
  const visibleItems = MENU_ITEMS.filter(item => isAdmin ? item.requireAdmin : !item.requireAdmin);

  // 提取分组信息
  const groups = Array.from(new Set(visibleItems.map((item, index) => item.group)));
  const handleLogout = () => {
    reset();
    router.push('/adminlogin');
  };
  if (!mounted) return <div className="w-64 h-screen bg-card border-r border-border" />; // 防止水合阶段闪烁

  return <aside className={`h-screen flex flex-col sticky top-0 transition-all duration-300 bg-card border-r border-border shadow-md z-50 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      {/* 顶部 Brand Logo 区 */}
      <div className="flex items-center justify-between p-6 shrink-0 relative">
        {!isCollapsed && <Link href={isAdmin ? "/admindashboard" : "/adminlogin"} className="flex items-center gap-3 overflow-hidden truncate">
            {/* 预留Logo图形区域 */}
            <div className="w-9 h-9 rounded-md bg-primary flex items-center justify-center shrink-0 shadow-sm shadow-primary/20">
              <Car className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">MoroRide</span>
          </Link>}
        
        {/* 如果折叠状态，将Logo居中 */}
        {isCollapsed && <Link href={isAdmin ? "/admindashboard" : "/adminlogin"} className="w-full flex justify-center">
             <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center shadow-sm shadow-primary/20 transition-transform hover:scale-105 active:scale-95">
               <Car className="w-6 h-6 text-primary-foreground" />
             </div>
           </Link>}

        {/* 侧边栏折叠控制开关 - 绝对定位悬浮在边缘 */}
        <button onClick={() => setIsCollapsed(!isCollapsed)} className="absolute -right-3 top-8 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center shadow-xs z-10 text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer">
          {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* 中部导航区 */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col gap-6 p-4 scrollbar-hide">
        {groups.map((group, index) => <div key={group} className="flex flex-col gap-1.5">
            {/* 分组标题 */}
            {!isCollapsed && <div className="px-3 py-1.5 text-[11px] font-header font-bold uppercase tracking-[0.15em] text-muted-foreground/50 truncate">
                {group}
              </div>}
            {/* 隐藏标题时用横线占位维持层级感 */}
            {isCollapsed && <div className="w-full h-px mb-2 bg-border/50" />}
            
            {/* 菜单列表 */}
            {visibleItems.filter(item => item.group === group).map((item, index1) => {
          const isActive = pathname === item.route || pathname.startsWith(`${item.route}/`);
          return <Link key={item.id} href={item.route} title={isCollapsed ? item.title : undefined} className={`group flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 ${isActive ? 'bg-primary/10 text-primary shadow-xs ring-1 ring-primary/20' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'} ${isCollapsed ? 'justify-center' : ''}`}>
                  <item.icon className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-primary' : 'text-muted-foreground/70'}`} />
                  {!isCollapsed && <span className={`truncate flex-1 font-body text-sm ${isActive ? 'font-semibold' : 'font-medium'}`}>
                      {item.title}
                    </span>}
                </Link>;
        })}
          </div>)}
      </nav>

      {/* 底部用户区 */}
      <div className="p-4 shrink-0 flex flex-col gap-2 border-t border-border bg-card">
        {isAdmin && <>
            <Link href="/adminprofile" title={isCollapsed ? 'Admin Profile' : undefined} className={`group flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 text-muted-foreground hover:bg-accent hover:text-accent-foreground ${isCollapsed ? 'justify-center' : ''}`}>
              <div className="w-5 h-5 shrink-0 flex items-center justify-center rounded-full bg-muted group-hover:bg-primary/20 transition-colors">
                <User className="w-3.5 h-3.5 group-hover:text-primary transition-colors" />
              </div>
              {!isCollapsed && <span className="truncate flex-1 font-body text-sm font-medium">
                  {username || 'Administrator'}
                </span>}
            </Link>
            
            <button onClick={handleLogout} title={isCollapsed ? 'Logout' : undefined} className={`group flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 text-muted-foreground hover:bg-destructive/10 hover:text-destructive cursor-pointer ${isCollapsed ? 'justify-center' : ''}`}>
              <LogOut className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              {!isCollapsed && <span className="truncate flex-1 text-left font-body text-sm font-medium">
                  Logout
                </span>}
            </button>
          </>}
      </div>
    </aside>;
}
