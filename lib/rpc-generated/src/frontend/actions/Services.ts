/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/Services';

type Actions = typeof import('../../../../../src/frontend/actions/Services');
export const getActiveServiceList = (...args: Parameters<Actions["getActiveServiceList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getActiveServiceList"]>>>("src.frontend.actions.Services.getActiveServiceList", ...args);
