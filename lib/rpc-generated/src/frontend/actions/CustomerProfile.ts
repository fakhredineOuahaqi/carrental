/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/CustomerProfile';

type Actions = typeof import('../../../../../src/frontend/actions/CustomerProfile');
export const getCustomerProfile = (...args: Parameters<Actions["getCustomerProfile"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerProfile"]>>>("src.frontend.actions.CustomerProfile.getCustomerProfile", ...args);
export const updateCustomerProfile = (...args: Parameters<Actions["updateCustomerProfile"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateCustomerProfile"]>>>("src.frontend.actions.CustomerProfile.updateCustomerProfile", ...args);
export const updateCustomerPassword = (...args: Parameters<Actions["updateCustomerPassword"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateCustomerPassword"]>>>("src.frontend.actions.CustomerProfile.updateCustomerPassword", ...args);
