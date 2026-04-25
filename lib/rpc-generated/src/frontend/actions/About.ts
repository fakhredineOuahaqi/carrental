/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/About';

type Actions = typeof import('../../../../../src/frontend/actions/About');
export const getAboutPageData = (...args: Parameters<Actions["getAboutPageData"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAboutPageData"]>>>("src.frontend.actions.About.getAboutPageData", ...args);
