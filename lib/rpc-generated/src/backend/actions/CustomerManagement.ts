/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/CustomerManagement';

type Actions = typeof import('../../../../../src/backend/actions/CustomerManagement');
export const getCustomerList = (...args: Parameters<Actions["getCustomerList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerList"]>>>("src.backend.actions.CustomerManagement.getCustomerList", ...args);
export const getCustomerDetail = (...args: Parameters<Actions["getCustomerDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerDetail"]>>>("src.backend.actions.CustomerManagement.getCustomerDetail", ...args);
export const deleteCustomer = (...args: Parameters<Actions["deleteCustomer"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteCustomer"]>>>("src.backend.actions.CustomerManagement.deleteCustomer", ...args);
