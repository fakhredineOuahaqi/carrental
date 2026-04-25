/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/Faq';

type Actions = typeof import('../../../../../src/frontend/actions/Faq');
export const getFaqList = (...args: Parameters<Actions["getFaqList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFaqList"]>>>("src.frontend.actions.Faq.getFaqList", ...args);
