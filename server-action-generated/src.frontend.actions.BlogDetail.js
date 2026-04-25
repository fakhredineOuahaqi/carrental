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

// common-redirect:@/frontend/action_utils
var require_action_utils = __commonJS({
  "common-redirect:@/frontend/action_utils"(exports2, module2) {
    module2.exports = require("./_common").frontendAuth;
  }
});

// src/frontend/actions/BlogDetail.ts
var BlogDetail_exports = {};
__export(BlogDetail_exports, {
  getArticleDetail: () => getArticleDetail,
  getRelatedArticles: () => getRelatedArticles
});
module.exports = __toCommonJS(BlogDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getArticleDetail = (0, import_action_utils.withResult)(
  async (input) => {
    if (!input.slug) {
      throw new Error("Article slug is required.");
    }
    const article = await import_prisma.default.article.findFirst({
      where: {
        slug: input.slug,
        status: "PUBLISHED"
        // Only published articles are visible on the frontend
      }
    });
    if (!article) {
      throw new Error("Article not found or not published yet.");
    }
    return {
      article: {
        id: article.id,
        title: article.title,
        slug: article.slug,
        featuredImageUrl: article.featuredImageUrl,
        category: article.category,
        excerpt: article.excerpt,
        contentJson: article.contentJson,
        tagsJson: article.tagsJson,
        estimatedReadTime: article.estimatedReadTime,
        publishDate: article.publishDate ? article.publishDate.toISOString() : null,
        createdAt: article.createdAt.toISOString(),
        updatedAt: article.updatedAt.toISOString()
      }
    };
  }
);
var getRelatedArticles = (0, import_action_utils.withResult)(
  async (input) => {
    const take = input.take || 3;
    const articles = await import_prisma.default.article.findMany({
      where: {
        status: "PUBLISHED",
        slug: {
          not: input.currentSlug
          // Exclude the current article being read
        }
      },
      orderBy: {
        publishDate: "desc"
        // Display the most recently published articles
      },
      take,
      select: {
        id: true,
        title: true,
        slug: true,
        featuredImageUrl: true,
        category: true,
        publishDate: true,
        estimatedReadTime: true
      }
    });
    const list = articles.map((a) => ({
      id: a.id,
      title: a.title,
      slug: a.slug,
      featuredImageUrl: a.featuredImageUrl,
      category: a.category,
      publishDate: a.publishDate ? a.publishDate.toISOString() : null,
      estimatedReadTime: a.estimatedReadTime
    }));
    return { list };
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getArticleDetail,
  getRelatedArticles
});
