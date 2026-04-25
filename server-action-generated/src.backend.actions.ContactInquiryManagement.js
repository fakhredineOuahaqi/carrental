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

// src/backend/actions/ContactInquiryManagement.ts
var ContactInquiryManagement_exports = {};
__export(ContactInquiryManagement_exports, {
  deleteInquiry: () => deleteInquiry,
  getInquiryDetail: () => getInquiryDetail,
  getInquiryList: () => getInquiryList,
  getInquiryMetrics: () => getInquiryMetrics,
  updateInquiryStatus: () => updateInquiryStatus
});
module.exports = __toCommonJS(ContactInquiryManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getInquiryMetrics = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const [totalCount, unreadCount, readCount] = await import_prisma.default.$transaction([
      import_prisma.default.contactinquiry.count(),
      import_prisma.default.contactinquiry.count({ where: { status: "UNREAD" } }),
      import_prisma.default.contactinquiry.count({ where: { status: "READ" } })
    ]);
    return {
      metrics_totalCount: totalCount,
      metrics_unreadCount: unreadCount,
      metrics_readCount: readCount
    };
  })
);
var getInquiryList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const {
      inquiry_keyword,
      inquiry_statusFilter,
      page = 1,
      page_size = 20
    } = input;
    const skip = (page - 1) * page_size;
    const take = page_size;
    const whereCondition = {};
    if (inquiry_statusFilter && inquiry_statusFilter !== "ALL") {
      whereCondition.status = inquiry_statusFilter;
    }
    if (inquiry_keyword && inquiry_keyword.trim() !== "") {
      const keyword = inquiry_keyword.trim();
      whereCondition.OR = [
        { name: { contains: keyword } },
        { email: { contains: keyword } },
        { subject: { contains: keyword } }
      ];
    }
    const [total, records] = await import_prisma.default.$transaction([
      import_prisma.default.contactinquiry.count({ where: whereCondition }),
      import_prisma.default.contactinquiry.findMany({
        where: whereCondition,
        orderBy: { createdAt: "desc" },
        skip,
        take
      })
    ]);
    const list = records.map((record) => ({
      inquiry_id: record.id,
      inquiry_name: record.name,
      inquiry_email: record.email,
      inquiry_subject: record.subject,
      inquiry_status: record.status,
      inquiry_createdAt: record.createdAt.toISOString()
    }));
    return {
      list,
      total
    };
  })
);
var getInquiryDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    let inquiry = await import_prisma.default.contactinquiry.findUnique({
      where: { id: input.inquiry_id }
    });
    if (!inquiry) {
      throw new Error("Contact inquiry not found.");
    }
    if (inquiry.status === "UNREAD") {
      inquiry = await import_prisma.default.contactinquiry.update({
        where: { id: input.inquiry_id },
        data: { status: "READ" }
      });
    }
    return {
      detail: {
        inquiry_id: inquiry.id,
        inquiry_name: inquiry.name,
        inquiry_email: inquiry.email,
        inquiry_phone: inquiry.phone,
        inquiry_subject: inquiry.subject,
        inquiry_message: inquiry.message,
        inquiry_status: inquiry.status,
        inquiry_createdAt: inquiry.createdAt.toISOString()
      }
    };
  })
);
var updateInquiryStatus = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const existing = await import_prisma.default.contactinquiry.findUnique({
      where: { id: input.inquiry_id }
    });
    if (!existing) {
      throw new Error("Contact inquiry not found.");
    }
    await import_prisma.default.contactinquiry.update({
      where: { id: input.inquiry_id },
      data: { status: input.inquiry_status }
    });
    return { success: true };
  })
);
var deleteInquiry = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const existing = await import_prisma.default.contactinquiry.findUnique({
      where: { id: input.inquiry_id }
    });
    if (!existing) {
      throw new Error("Contact inquiry not found.");
    }
    await import_prisma.default.contactinquiry.delete({
      where: { id: input.inquiry_id }
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  deleteInquiry,
  getInquiryDetail,
  getInquiryList,
  getInquiryMetrics,
  updateInquiryStatus
});
