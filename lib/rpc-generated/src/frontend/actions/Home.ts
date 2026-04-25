/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/Home';

type Actions = typeof import('../../../../../src/frontend/actions/Home');
export const getTrustMetrics = (...args: Parameters<Actions["getTrustMetrics"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getTrustMetrics"]>>>("src.frontend.actions.Home.getTrustMetrics", ...args);
export const getLocations = (...args: Parameters<Actions["getLocations"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getLocations"]>>>("src.frontend.actions.Home.getLocations", ...args);
export const getServices = (...args: Parameters<Actions["getServices"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getServices"]>>>("src.frontend.actions.Home.getServices", ...args);
export const getCarCategories = (...args: Parameters<Actions["getCarCategories"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCarCategories"]>>>("src.frontend.actions.Home.getCarCategories", ...args);
export const getFeaturedCars = (...args: Parameters<Actions["getFeaturedCars"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFeaturedCars"]>>>("src.frontend.actions.Home.getFeaturedCars", ...args);
export const getTestimonials = (...args: Parameters<Actions["getTestimonials"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getTestimonials"]>>>("src.frontend.actions.Home.getTestimonials", ...args);
export const getBlogArticles = (...args: Parameters<Actions["getBlogArticles"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getBlogArticles"]>>>("src.frontend.actions.Home.getBlogArticles", ...args);
