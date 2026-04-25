/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/CustomerBookings';

type Actions = typeof import('../../../../../src/frontend/actions/CustomerBookings');
export const getCustomerBookings = (...args: Parameters<Actions["getCustomerBookings"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerBookings"]>>>("src.frontend.actions.CustomerBookings.getCustomerBookings", ...args);
