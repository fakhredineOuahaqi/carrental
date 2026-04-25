/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/CarCategoryManagement';

type Actions = typeof import('../../../../../src/backend/actions/CarCategoryManagement');
export const getCarCategoryList = (...args: Parameters<Actions["getCarCategoryList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCarCategoryList"]>>>("src.backend.actions.CarCategoryManagement.getCarCategoryList", ...args);
export const saveCarCategory = (...args: Parameters<Actions["saveCarCategory"]>) => 
  rpcCall<Awaited<ReturnType<Actions["saveCarCategory"]>>>("src.backend.actions.CarCategoryManagement.saveCarCategory", ...args);
export const deleteCarCategory = (...args: Parameters<Actions["deleteCarCategory"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteCarCategory"]>>>("src.backend.actions.CarCategoryManagement.deleteCarCategory", ...args);
