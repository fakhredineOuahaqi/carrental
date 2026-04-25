/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/FleetDetail';

type Actions = typeof import('../../../../../src/frontend/actions/FleetDetail');
export const getFleetDetail = (...args: Parameters<Actions["getFleetDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFleetDetail"]>>>("src.frontend.actions.FleetDetail.getFleetDetail", ...args);
export const getActiveLocations = (...args: Parameters<Actions["getActiveLocations"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getActiveLocations"]>>>("src.frontend.actions.FleetDetail.getActiveLocations", ...args);
export const calculateBookingPrice = (...args: Parameters<Actions["calculateBookingPrice"]>) => 
  rpcCall<Awaited<ReturnType<Actions["calculateBookingPrice"]>>>("src.frontend.actions.FleetDetail.calculateBookingPrice", ...args);
export const submitBooking = (...args: Parameters<Actions["submitBooking"]>) => 
  rpcCall<Awaited<ReturnType<Actions["submitBooking"]>>>("src.frontend.actions.FleetDetail.submitBooking", ...args);
