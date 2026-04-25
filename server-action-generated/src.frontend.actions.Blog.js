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

// src/frontend/actions/Blog.ts
var Blog_exports = {};
__export(Blog_exports, {
  getArticleList: () => getArticleList,
  getFeaturedArticle: () => getFeaturedArticle,
  subscribeNewsletter: () => subscribeNewsletter
});
module.exports = __toCommonJS(Blog_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
function formatArticleRecord(record) {
  let formattedPublishDate = null;
  if (record.publishDate) {
    const d = record.publishDate;
    const year = d.getUTCFullYear();
    const month = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    formattedPublishDate = `${year}-${month}-${day}`;
  }
  return {
    article_id: record.id,
    article_title: record.title,
    article_slug: record.slug,
    article_featuredImageUrl: record.featuredImageUrl,
    article_category: record.category,
    article_excerpt: record.excerpt,
    article_tagsJson: record.tagsJson,
    article_estimatedReadTime: record.estimatedReadTime,
    article_publishDate: formattedPublishDate
  };
}
var getFeaturedArticle = (0, import_action_utils.withResult)(
  async (input) => {
    const whereClause = {
      status: "PUBLISHED"
    };
    if (input.category) {
      whereClause.category = input.category;
    }
    const featuredRecord = await import_prisma.default.article.findFirst({
      where: whereClause,
      orderBy: {
        publishDate: "desc"
      }
    });
    return {
      article: featuredRecord ? formatArticleRecord(featuredRecord) : null
    };
  }
);
var getArticleList = (0, import_action_utils.withResult)(
  async (input) => {
    const { category, page = 1, page_size = 6, exclude_article_id } = input;
    const skip = (Math.max(1, page) - 1) * Math.max(1, page_size);
    const take = Math.max(1, page_size);
    const whereClause = {
      status: "PUBLISHED"
    };
    if (category) {
      whereClause.category = category;
    }
    if (exclude_article_id) {
      whereClause.id = {
        not: exclude_article_id
      };
    }
    const [total, records] = await Promise.all([
      import_prisma.default.article.count({
        where: whereClause
      }),
      import_prisma.default.article.findMany({
        where: whereClause,
        orderBy: {
          publishDate: "desc"
        },
        skip,
        take
      })
    ]);
    return {
      list: records.map(formatArticleRecord),
      total
    };
  }
);
var subscribeNewsletter = (0, import_action_utils.withResult)(
  async (input) => {
    if (!input.email || !input.email.includes("@")) {
      throw new Error("Please enter a valid email address.");
    }
    return {
      success: true
    };
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getArticleList,
  getFeaturedArticle,
  subscribeNewsletter
});
