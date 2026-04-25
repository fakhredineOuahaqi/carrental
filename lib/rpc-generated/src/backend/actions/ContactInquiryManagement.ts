/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/ContactInquiryManagement';

type Actions = typeof import('../../../../../src/backend/actions/ContactInquiryManagement');
export const getInquiryMetrics = (...args: Parameters<Actions["getInquiryMetrics"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getInquiryMetrics"]>>>("src.backend.actions.ContactInquiryManagement.getInquiryMetrics", ...args);
export const getInquiryList = (...args: Parameters<Actions["getInquiryList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getInquiryList"]>>>("src.backend.actions.ContactInquiryManagement.getInquiryList", ...args);
export const getInquiryDetail = (...args: Parameters<Actions["getInquiryDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getInquiryDetail"]>>>("src.backend.actions.ContactInquiryManagement.getInquiryDetail", ...args);
export const updateInquiryStatus = (...args: Parameters<Actions["updateInquiryStatus"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateInquiryStatus"]>>>("src.backend.actions.ContactInquiryManagement.updateInquiryStatus", ...args);
export const deleteInquiry = (...args: Parameters<Actions["deleteInquiry"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteInquiry"]>>>("src.backend.actions.ContactInquiryManagement.deleteInquiry", ...args);
