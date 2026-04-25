/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/CustomerBookingDetail';

type Actions = typeof import('../../../../../src/frontend/actions/CustomerBookingDetail');
export const getCustomerBookingDetail = (...args: Parameters<Actions["getCustomerBookingDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerBookingDetail"]>>>("src.frontend.actions.CustomerBookingDetail.getCustomerBookingDetail", ...args);
export const cancelCustomerBooking = (...args: Parameters<Actions["cancelCustomerBooking"]>) => 
  rpcCall<Awaited<ReturnType<Actions["cancelCustomerBooking"]>>>("src.frontend.actions.CustomerBookingDetail.cancelCustomerBooking", ...args);
