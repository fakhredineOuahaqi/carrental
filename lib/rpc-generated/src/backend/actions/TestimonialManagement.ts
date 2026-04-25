/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/TestimonialManagement';

type Actions = typeof import('../../../../../src/backend/actions/TestimonialManagement');
export const getTestimonialList = (...args: Parameters<Actions["getTestimonialList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getTestimonialList"]>>>("src.backend.actions.TestimonialManagement.getTestimonialList", ...args);
export const getTestimonialDetail = (...args: Parameters<Actions["getTestimonialDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getTestimonialDetail"]>>>("src.backend.actions.TestimonialManagement.getTestimonialDetail", ...args);
export const createTestimonial = (...args: Parameters<Actions["createTestimonial"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createTestimonial"]>>>("src.backend.actions.TestimonialManagement.createTestimonial", ...args);
export const updateTestimonial = (...args: Parameters<Actions["updateTestimonial"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateTestimonial"]>>>("src.backend.actions.TestimonialManagement.updateTestimonial", ...args);
export const deleteTestimonial = (...args: Parameters<Actions["deleteTestimonial"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteTestimonial"]>>>("src.backend.actions.TestimonialManagement.deleteTestimonial", ...args);
