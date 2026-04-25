/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/frontend/actions/BlogDetail';

type Actions = typeof import('../../../../../src/frontend/actions/BlogDetail');
export const getArticleDetail = (...args: Parameters<Actions["getArticleDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getArticleDetail"]>>>("src.frontend.actions.BlogDetail.getArticleDetail", ...args);
export const getRelatedArticles = (...args: Parameters<Actions["getRelatedArticles"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRelatedArticles"]>>>("src.frontend.actions.BlogDetail.getRelatedArticles", ...args);
