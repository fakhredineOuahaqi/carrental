/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/CustomerDashboard';

type Actions = typeof import('../../../../../src/frontend/actions/CustomerDashboard');
export const getDashboardStats = (...args: Parameters<Actions["getDashboardStats"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getDashboardStats"]>>>("src.frontend.actions.CustomerDashboard.getDashboardStats", ...args);
export const getRecentBookings = (...args: Parameters<Actions["getRecentBookings"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRecentBookings"]>>>("src.frontend.actions.CustomerDashboard.getRecentBookings", ...args);
