/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/CarManagement';

type Actions = typeof import('../../../../../src/backend/actions/CarManagement');
export const getCarCategoryOptions = (...args: Parameters<Actions["getCarCategoryOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCarCategoryOptions"]>>>("src.backend.actions.CarManagement.getCarCategoryOptions", ...args);
export const getCarList = (...args: Parameters<Actions["getCarList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCarList"]>>>("src.backend.actions.CarManagement.getCarList", ...args);
export const getCarDetail = (...args: Parameters<Actions["getCarDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCarDetail"]>>>("src.backend.actions.CarManagement.getCarDetail", ...args);
export const createCar = (...args: Parameters<Actions["createCar"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createCar"]>>>("src.backend.actions.CarManagement.createCar", ...args);
export const updateCar = (...args: Parameters<Actions["updateCar"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateCar"]>>>("src.backend.actions.CarManagement.updateCar", ...args);
export const deleteCar = (...args: Parameters<Actions["deleteCar"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteCar"]>>>("src.backend.actions.CarManagement.deleteCar", ...args);
