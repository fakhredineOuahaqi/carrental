/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/CustomerRegister';

type Actions = typeof import('../../../../../src/frontend/actions/CustomerRegister');
export const registerCustomer = (...args: Parameters<Actions["registerCustomer"]>) => 
  rpcCall<Awaited<ReturnType<Actions["registerCustomer"]>>>("src.frontend.actions.CustomerRegister.registerCustomer", ...args);
export const submitDraftBooking = (...args: Parameters<Actions["submitDraftBooking"]>) => 
  rpcCall<Awaited<ReturnType<Actions["submitDraftBooking"]>>>("src.frontend.actions.CustomerRegister.submitDraftBooking", ...args);
