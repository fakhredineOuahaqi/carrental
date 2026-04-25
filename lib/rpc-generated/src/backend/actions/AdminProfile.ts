/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/AdminProfile';

type Actions = typeof import('../../../../../src/backend/actions/AdminProfile');
export const getAdminProfile = (...args: Parameters<Actions["getAdminProfile"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAdminProfile"]>>>("src.backend.actions.AdminProfile.getAdminProfile", ...args);
export const updateAdminProfile = (...args: Parameters<Actions["updateAdminProfile"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateAdminProfile"]>>>("src.backend.actions.AdminProfile.updateAdminProfile", ...args);
export const updateAdminPassword = (...args: Parameters<Actions["updateAdminPassword"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateAdminPassword"]>>>("src.backend.actions.AdminProfile.updateAdminPassword", ...args);
