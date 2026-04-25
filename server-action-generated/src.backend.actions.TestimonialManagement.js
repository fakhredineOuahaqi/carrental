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

// src/backend/actions/TestimonialManagement.ts
var TestimonialManagement_exports = {};
__export(TestimonialManagement_exports, {
  createTestimonial: () => createTestimonial,
  deleteTestimonial: () => deleteTestimonial,
  getTestimonialDetail: () => getTestimonialDetail,
  getTestimonialList: () => getTestimonialList,
  updateTestimonial: () => updateTestimonial
});
module.exports = __toCommonJS(TestimonialManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getTestimonialList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { keyword, status, sortBy, page = 1, pageSize = 20 } = input;
    const skip = (Math.max(1, page) - 1) * pageSize;
    const take = pageSize;
    const where = {};
    if (keyword) {
      where.customerName = { contains: keyword };
    }
    if (status) {
      where.status = status.toUpperCase();
    }
    let orderBy = [{ createdAt: "desc" }];
    if (sortBy === "DISPLAY_ORDER") {
      orderBy = [{ displayOrder: "asc" }, { createdAt: "desc" }];
    } else if (sortBy === "RATING") {
      orderBy = [{ rating: "desc" }, { createdAt: "desc" }];
    } else if (sortBy === "DATE_ADDED") {
      orderBy = [{ createdAt: "desc" }];
    }
    const [total, records] = await import_prisma.default.$transaction([
      import_prisma.default.testimonial.count({ where }),
      import_prisma.default.testimonial.findMany({
        where,
        orderBy,
        skip,
        take
      })
    ]);
    const list = records.map((record) => ({
      id: record.id,
      customerName: record.customerName,
      photoUrl: record.photoUrl,
      travelerType: record.travelerType,
      rating: record.rating,
      quote: record.quote,
      displayOrder: record.displayOrder,
      status: record.status,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt
    }));
    return { total, list };
  })
);
var getTestimonialDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const record = await import_prisma.default.testimonial.findUnique({
      where: { id: input.id }
    });
    if (!record) {
      return { testimonial: null };
    }
    return {
      testimonial: {
        id: record.id,
        customerName: record.customerName,
        photoUrl: record.photoUrl,
        travelerType: record.travelerType,
        rating: record.rating,
        quote: record.quote,
        displayOrder: record.displayOrder,
        status: record.status,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt
      }
    };
  })
);
var createTestimonial = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
      throw new Error("Rating must be an integer between 1 and 5.");
    }
    const newTestimonial = await import_prisma.default.testimonial.create({
      data: {
        customerName: input.customerName,
        photoUrl: input.photoUrl ?? null,
        travelerType: input.travelerType,
        rating: input.rating,
        quote: input.quote,
        displayOrder: input.displayOrder,
        status: input.status.toUpperCase()
      }
    });
    return { id: newTestimonial.id };
  })
);
var updateTestimonial = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
      throw new Error("Rating must be an integer between 1 and 5.");
    }
    const existing = await import_prisma.default.testimonial.findUnique({
      where: { id: input.id }
    });
    if (!existing) {
      throw new Error("Testimonial not found.");
    }
    await import_prisma.default.testimonial.update({
      where: { id: input.id },
      data: {
        customerName: input.customerName,
        photoUrl: input.photoUrl ?? null,
        travelerType: input.travelerType,
        rating: input.rating,
        quote: input.quote,
        displayOrder: input.displayOrder,
        status: input.status.toUpperCase()
      }
    });
    return { success: true };
  })
);
var deleteTestimonial = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const existing = await import_prisma.default.testimonial.findUnique({
      where: { id: input.id }
    });
    if (!existing) {
      throw new Error("Testimonial not found.");
    }
    await import_prisma.default.testimonial.delete({
      where: { id: input.id }
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createTestimonial,
  deleteTestimonial,
  getTestimonialDetail,
  getTestimonialList,
  updateTestimonial
});
