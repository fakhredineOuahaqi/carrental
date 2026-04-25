/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/CustomerLogin';

type Actions = typeof import('../../../../../src/frontend/actions/CustomerLogin');
export const loginCustomer = (...args: Parameters<Actions["loginCustomer"]>) => 
  rpcCall<Awaited<ReturnType<Actions["loginCustomer"]>>>("src.frontend.actions.CustomerLogin.loginCustomer", ...args);
