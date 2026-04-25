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

// src/backend/actions/FaqManagement.ts
var FaqManagement_exports = {};
__export(FaqManagement_exports, {
  createFaq: () => createFaq,
  deleteFaq: () => deleteFaq,
  getFaqList: () => getFaqList,
  updateFaq: () => updateFaq,
  updateFaqOrders: () => updateFaqOrders
});
module.exports = __toCommonJS(FaqManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getFaqList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { keyword, category, status, page = 1, page_size = 20 } = input;
    const skip = Math.max(0, (page - 1) * page_size);
    const take = page_size > 0 ? page_size : 20;
    const whereClause = {};
    if (keyword && keyword.trim() !== "") {
      whereClause.OR = [
        { question: { contains: keyword } },
        { answer: { contains: keyword } }
      ];
    }
    if (category && category.trim() !== "") {
      whereClause.category = category.toUpperCase();
    }
    if (status && status.trim() !== "") {
      whereClause.status = status.toUpperCase();
    }
    const [total, faqs] = await Promise.all([
      import_prisma.default.faq.count({ where: whereClause }),
      import_prisma.default.faq.findMany({
        where: whereClause,
        orderBy: [
          { displayOrder: "asc" },
          { createdAt: "asc" }
        ],
        skip,
        take
      })
    ]);
    const list = faqs.map((faq) => ({
      faq_id: faq.id,
      faq_question: faq.question,
      faq_answer: faq.answer,
      faq_category: faq.category,
      faq_displayOrder: faq.displayOrder,
      faq_status: faq.status,
      faq_createdAt: faq.createdAt.toISOString(),
      faq_updatedAt: faq.updatedAt.toISOString()
    }));
    return {
      list,
      total
    };
  })
);
var createFaq = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!input.faq_question || !input.faq_answer || !input.faq_category || !input.faq_status) {
      throw new Error("Please fill in all required fields.");
    }
    const newFaq = await import_prisma.default.faq.create({
      data: {
        question: input.faq_question,
        answer: input.faq_answer,
        category: input.faq_category.toUpperCase(),
        displayOrder: input.faq_displayOrder ?? 0,
        status: input.faq_status.toUpperCase()
      }
    });
    return { faq_id: newFaq.id };
  })
);
var updateFaq = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!input.faq_id) {
      throw new Error("FAQ ID is required for update.");
    }
    const existingFaq = await import_prisma.default.faq.findUnique({
      where: { id: input.faq_id }
    });
    if (!existingFaq) {
      throw new Error("FAQ not found.");
    }
    await import_prisma.default.faq.update({
      where: { id: input.faq_id },
      data: {
        question: input.faq_question,
        answer: input.faq_answer,
        category: input.faq_category.toUpperCase(),
        displayOrder: input.faq_displayOrder,
        status: input.faq_status.toUpperCase()
      }
    });
    return { success: true };
  })
);
var deleteFaq = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!input.faq_id) {
      throw new Error("FAQ ID is required for deletion.");
    }
    const existingFaq = await import_prisma.default.faq.findUnique({
      where: { id: input.faq_id }
    });
    if (!existingFaq) {
      throw new Error("FAQ not found.");
    }
    await import_prisma.default.faq.delete({
      where: { id: input.faq_id }
    });
    return { success: true };
  })
);
var updateFaqOrders = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!input.items || input.items.length === 0) {
      return { success: true };
    }
    await import_prisma.default.$transaction(
      input.items.map(
        (item) => import_prisma.default.faq.update({
          where: { id: item.faq_id },
          data: { displayOrder: item.faq_displayOrder }
        })
      )
    );
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createFaq,
  deleteFaq,
  getFaqList,
  updateFaq,
  updateFaqOrders
});
