"use server";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// common-redirect:@/tools/prisma
var require_prisma = __commonJS({
  "common-redirect:@/tools/prisma"(exports2, module2) {
    module2.exports = require("./_common").prisma;
  }
});

// common-redirect:@/backend/action_utils
var require_action_utils = __commonJS({
  "common-redirect:@/backend/action_utils"(exports2, module2) {
    module2.exports = require("./_common").backendAuth;
  }
});

// src/backend/actions/BlogArticleManagement.ts
var BlogArticleManagement_exports = {};
__export(BlogArticleManagement_exports, {
  checkArticleSlugUnique: () => checkArticleSlugUnique,
  createArticle: () => createArticle,
  deleteArticle: () => deleteArticle,
  getArticleDetail: () => getArticleDetail,
  getArticleList: () => getArticleList,
  getArticleStats: () => getArticleStats,
  updateArticle: () => updateArticle
});
module.exports = __toCommonJS(BlogArticleManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
function mapDbArticleToItem(dbArticle) {
  return {
    article_id: dbArticle.id,
    article_title: dbArticle.title,
    article_slug: dbArticle.slug,
    article_featuredImageUrl: dbArticle.featuredImageUrl,
    article_category: dbArticle.category,
    article_estimatedReadTime: dbArticle.estimatedReadTime,
    article_status: dbArticle.status,
    article_publishDate: dbArticle.publishDate ? dbArticle.publishDate.toISOString() : null,
    article_createdAt: dbArticle.createdAt.toISOString(),
    article_updatedAt: dbArticle.updatedAt.toISOString()
  };
}
var getArticleStats = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const total = await import_prisma.default.article.count();
    const published = await import_prisma.default.article.count({
      where: { status: "PUBLISHED" }
    });
    return {
      stats_total: total,
      stats_published: published,
      stats_drafts: total - published
    };
  })
);
var getArticleList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(
    async (input) => {
      const page = input.page_current && input.page_current > 0 ? input.page_current : 1;
      const size = input.page_size && input.page_size > 0 ? input.page_size : 20;
      const skip = (page - 1) * size;
      const whereClause = {};
      if (input.filter_keyword) {
        whereClause.OR = [
          { title: { contains: input.filter_keyword } },
          { slug: { contains: input.filter_keyword } }
        ];
      }
      if (input.filter_category) {
        whereClause.category = input.filter_category;
      }
      if (input.filter_status) {
        whereClause.status = input.filter_status;
      }
      const [totalCount, dbArticles] = await import_prisma.default.$transaction([
        import_prisma.default.article.count({ where: whereClause }),
        import_prisma.default.article.findMany({
          where: whereClause,
          skip,
          take: size,
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            title: true,
            slug: true,
            featuredImageUrl: true,
            category: true,
            estimatedReadTime: true,
            status: true,
            publishDate: true,
            createdAt: true,
            updatedAt: true
          }
        })
      ]);
      return {
        list: dbArticles.map(mapDbArticleToItem),
        pagination_total: totalCount
      };
    }
  )
);
var getArticleDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(
    async (input) => {
      const dbArticle = await import_prisma.default.article.findUnique({
        where: { id: input.article_id }
      });
      if (!dbArticle) {
        throw new Error("The article was not found.");
      }
      return {
        article: {
          ...mapDbArticleToItem(dbArticle),
          article_excerpt: dbArticle.excerpt,
          article_contentJson: dbArticle.contentJson,
          article_tagsJson: dbArticle.tagsJson ? dbArticle.tagsJson : null
        }
      };
    }
  )
);
var checkArticleSlugUnique = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(
    async (input) => {
      const rawSlug = input.article_slug.trim().toLowerCase();
      if (!rawSlug) {
        return { isUnique: false };
      }
      const existing = await import_prisma.default.article.findUnique({
        where: { slug: rawSlug },
        select: { id: true }
      });
      const isUnique = !existing || existing.id === input.article_excludeId;
      return { isUnique };
    }
  )
);
var createArticle = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(
    async (input) => {
      const slugVal = input.article_slug.trim().toLowerCase();
      const slugExists = await import_prisma.default.article.findUnique({ where: { slug: slugVal } });
      if (slugExists) {
        throw new Error("The article slug already exists. Please choose a different one.");
      }
      if (input.article_status === "PUBLISHED" && !input.article_publishDate) {
        throw new Error("Publish date is required when publishing an article.");
      }
      const createdArticle = await import_prisma.default.article.create({
        data: {
          title: input.article_title.trim(),
          slug: slugVal,
          featuredImageUrl: input.article_featuredImageUrl,
          category: input.article_category,
          excerpt: input.article_excerpt,
          contentJson: input.article_contentJson,
          tagsJson: input.article_tagsJson ? input.article_tagsJson : void 0,
          estimatedReadTime: input.article_estimatedReadTime,
          publishDate: input.article_publishDate ? new Date(input.article_publishDate) : null,
          status: input.article_status
        }
      });
      return { article_id: createdArticle.id };
    }
  )
);
var updateArticle = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(
    async (input) => {
      const slugVal = input.article_slug.trim().toLowerCase();
      const targetArticle = await import_prisma.default.article.findUnique({
        where: { id: input.article_id }
      });
      if (!targetArticle) {
        throw new Error("The article was not found.");
      }
      const slugConflict = await import_prisma.default.article.findFirst({
        where: {
          slug: slugVal,
          id: { not: input.article_id }
        }
      });
      if (slugConflict) {
        throw new Error("The article slug already exists. Please choose a different one.");
      }
      const targetPublishDate = input.article_publishDate || (targetArticle.publishDate ? targetArticle.publishDate.toISOString() : null);
      if (input.article_status === "PUBLISHED" && !targetPublishDate) {
        throw new Error("Publish date is required when publishing an article.");
      }
      await import_prisma.default.article.update({
        where: { id: input.article_id },
        data: {
          title: input.article_title.trim(),
          slug: slugVal,
          featuredImageUrl: input.article_featuredImageUrl,
          category: input.article_category,
          excerpt: input.article_excerpt,
          contentJson: input.article_contentJson,
          tagsJson: input.article_tagsJson ? input.article_tagsJson : null,
          estimatedReadTime: input.article_estimatedReadTime,
          publishDate: targetPublishDate ? new Date(targetPublishDate) : null,
          status: input.article_status
        }
      });
      return { success: true };
    }
  )
);
var deleteArticle = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(
    async (input) => {
      const article = await import_prisma.default.article.findUnique({
        where: { id: input.article_id }
      });
      if (!article) {
        throw new Error("The article was not found.");
      }
      await import_prisma.default.article.delete({
        where: { id: input.article_id }
      });
      return { success: true };
    }
  )
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  checkArticleSlugUnique,
  createArticle,
  deleteArticle,
  getArticleDetail,
  getArticleList,
  getArticleStats,
  updateArticle
});
