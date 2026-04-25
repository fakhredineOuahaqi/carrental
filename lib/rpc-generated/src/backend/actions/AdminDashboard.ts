/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/AdminDashboard';

type Actions = typeof import('../../../../../src/backend/actions/AdminDashboard');
export const getAdminDashboardKpis = (...args: Parameters<Actions["getAdminDashboardKpis"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAdminDashboardKpis"]>>>("src.backend.actions.AdminDashboard.getAdminDashboardKpis", ...args);
export const getAdminRecentBookings = (...args: Parameters<Actions["getAdminRecentBookings"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAdminRecentBookings"]>>>("src.backend.actions.AdminDashboard.getAdminRecentBookings", ...args);
export const getAdminUnreadInquiries = (...args: Parameters<Actions["getAdminUnreadInquiries"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAdminUnreadInquiries"]>>>("src.backend.actions.AdminDashboard.getAdminUnreadInquiries", ...args);
export const exportAdminDashboardReport = (...args: Parameters<Actions["exportAdminDashboardReport"]>) => 
  rpcCall<Awaited<ReturnType<Actions["exportAdminDashboardReport"]>>>("src.backend.actions.AdminDashboard.exportAdminDashboardReport", ...args);
