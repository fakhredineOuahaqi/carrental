/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/ServiceManagement';

type Actions = typeof import('../../../../../src/backend/actions/ServiceManagement');
export const getServiceList = (...args: Parameters<Actions["getServiceList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getServiceList"]>>>("src.backend.actions.ServiceManagement.getServiceList", ...args);
export const getServiceDetail = (...args: Parameters<Actions["getServiceDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getServiceDetail"]>>>("src.backend.actions.ServiceManagement.getServiceDetail", ...args);
export const createService = (...args: Parameters<Actions["createService"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createService"]>>>("src.backend.actions.ServiceManagement.createService", ...args);
export const updateService = (...args: Parameters<Actions["updateService"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateService"]>>>("src.backend.actions.ServiceManagement.updateService", ...args);
export const deleteService = (...args: Parameters<Actions["deleteService"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteService"]>>>("src.backend.actions.ServiceManagement.deleteService", ...args);
export const duplicateService = (...args: Parameters<Actions["duplicateService"]>) => 
  rpcCall<Awaited<ReturnType<Actions["duplicateService"]>>>("src.backend.actions.ServiceManagement.duplicateService", ...args);
export const generateServiceSlug = (...args: Parameters<Actions["generateServiceSlug"]>) => 
  rpcCall<Awaited<ReturnType<Actions["generateServiceSlug"]>>>("src.backend.actions.ServiceManagement.generateServiceSlug", ...args);
