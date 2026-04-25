/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/Fleet';

type Actions = typeof import('../../../../../src/frontend/actions/Fleet');
export const getFleetPageFilters = (...args: Parameters<Actions["getFleetPageFilters"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFleetPageFilters"]>>>("src.frontend.actions.Fleet.getFleetPageFilters", ...args);
export const getFleetCars = (...args: Parameters<Actions["getFleetCars"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFleetCars"]>>>("src.frontend.actions.Fleet.getFleetCars", ...args);
