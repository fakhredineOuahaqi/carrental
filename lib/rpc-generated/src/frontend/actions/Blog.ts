/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/Blog';

type Actions = typeof import('../../../../../src/frontend/actions/Blog');
export const getFeaturedArticle = (...args: Parameters<Actions["getFeaturedArticle"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFeaturedArticle"]>>>("src.frontend.actions.Blog.getFeaturedArticle", ...args);
export const getArticleList = (...args: Parameters<Actions["getArticleList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getArticleList"]>>>("src.frontend.actions.Blog.getArticleList", ...args);
export const subscribeNewsletter = (...args: Parameters<Actions["subscribeNewsletter"]>) => 
  rpcCall<Awaited<ReturnType<Actions["subscribeNewsletter"]>>>("src.frontend.actions.Blog.subscribeNewsletter", ...args);
