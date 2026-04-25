/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/FaqManagement';

type Actions = typeof import('../../../../../src/backend/actions/FaqManagement');
export const getFaqList = (...args: Parameters<Actions["getFaqList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFaqList"]>>>("src.backend.actions.FaqManagement.getFaqList", ...args);
export const createFaq = (...args: Parameters<Actions["createFaq"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createFaq"]>>>("src.backend.actions.FaqManagement.createFaq", ...args);
export const updateFaq = (...args: Parameters<Actions["updateFaq"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateFaq"]>>>("src.backend.actions.FaqManagement.updateFaq", ...args);
export const deleteFaq = (...args: Parameters<Actions["deleteFaq"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteFaq"]>>>("src.backend.actions.FaqManagement.deleteFaq", ...args);
export const updateFaqOrders = (...args: Parameters<Actions["updateFaqOrders"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateFaqOrders"]>>>("src.backend.actions.FaqManagement.updateFaqOrders", ...args);
