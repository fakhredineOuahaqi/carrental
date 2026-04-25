/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
export type * from '../../../../../src/backend/actions/BlogArticleManagement';

type Actions = typeof import('../../../../../src/backend/actions/BlogArticleManagement');
export const getArticleStats = (...args: Parameters<Actions["getArticleStats"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getArticleStats"]>>>("src.backend.actions.BlogArticleManagement.getArticleStats", ...args);
export const getArticleList = (...args: Parameters<Actions["getArticleList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getArticleList"]>>>("src.backend.actions.BlogArticleManagement.getArticleList", ...args);
export const getArticleDetail = (...args: Parameters<Actions["getArticleDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getArticleDetail"]>>>("src.backend.actions.BlogArticleManagement.getArticleDetail", ...args);
export const checkArticleSlugUnique = (...args: Parameters<Actions["checkArticleSlugUnique"]>) => 
  rpcCall<Awaited<ReturnType<Actions["checkArticleSlugUnique"]>>>("src.backend.actions.BlogArticleManagement.checkArticleSlugUnique", ...args);
export const createArticle = (...args: Parameters<Actions["createArticle"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createArticle"]>>>("src.backend.actions.BlogArticleManagement.createArticle", ...args);
export const updateArticle = (...args: Parameters<Actions["updateArticle"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateArticle"]>>>("src.backend.actions.BlogArticleManagement.updateArticle", ...args);
export const deleteArticle = (...args: Parameters<Actions["deleteArticle"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteArticle"]>>>("src.backend.actions.BlogArticleManagement.deleteArticle", ...args);
