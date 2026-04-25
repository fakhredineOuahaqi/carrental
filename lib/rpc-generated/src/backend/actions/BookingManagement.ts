/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/BookingManagement';

type Actions = typeof import('../../../../../src/backend/actions/BookingManagement');
export const getBookingList = (...args: Parameters<Actions["getBookingList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getBookingList"]>>>("src.backend.actions.BookingManagement.getBookingList", ...args);
export const getBookingExportList = (...args: Parameters<Actions["getBookingExportList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getBookingExportList"]>>>("src.backend.actions.BookingManagement.getBookingExportList", ...args);
