/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/Locations';

type Actions = typeof import('../../../../../src/frontend/actions/Locations');
export const getActiveLocations = (...args: Parameters<Actions["getActiveLocations"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getActiveLocations"]>>>("src.frontend.actions.Locations.getActiveLocations", ...args);
