/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/Contact';

type Actions = typeof import('../../../../../src/frontend/actions/Contact');
export const submitContactInquiry = (...args: Parameters<Actions["submitContactInquiry"]>) => 
  rpcCall<Awaited<ReturnType<Actions["submitContactInquiry"]>>>("src.frontend.actions.Contact.submitContactInquiry", ...args);
