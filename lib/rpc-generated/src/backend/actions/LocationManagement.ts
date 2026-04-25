/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/LocationManagement';

type Actions = typeof import('../../../../../src/backend/actions/LocationManagement');
export const getLocationList = (...args: Parameters<Actions["getLocationList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getLocationList"]>>>("src.backend.actions.LocationManagement.getLocationList", ...args);
export const getLocationById = (...args: Parameters<Actions["getLocationById"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getLocationById"]>>>("src.backend.actions.LocationManagement.getLocationById", ...args);
export const saveLocation = (...args: Parameters<Actions["saveLocation"]>) => 
  rpcCall<Awaited<ReturnType<Actions["saveLocation"]>>>("src.backend.actions.LocationManagement.saveLocation", ...args);
export const deleteLocation = (...args: Parameters<Actions["deleteLocation"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteLocation"]>>>("src.backend.actions.LocationManagement.deleteLocation", ...args);
