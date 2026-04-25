/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/BookingDetail';

type Actions = typeof import('../../../../../src/backend/actions/BookingDetail');
export const getBookingDetail = (...args: Parameters<Actions["getBookingDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getBookingDetail"]>>>("src.backend.actions.BookingDetail.getBookingDetail", ...args);
export const updateBookingStatus = (...args: Parameters<Actions["updateBookingStatus"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateBookingStatus"]>>>("src.backend.actions.BookingDetail.updateBookingStatus", ...args);
export const updateAdminNotes = (...args: Parameters<Actions["updateAdminNotes"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateAdminNotes"]>>>("src.backend.actions.BookingDetail.updateAdminNotes", ...args);
