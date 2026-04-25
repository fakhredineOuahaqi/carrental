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

// src/backend/actions/ServiceManagement.ts
var ServiceManagement_exports = {};
__export(ServiceManagement_exports, {
  createService: () => createService,
  deleteService: () => deleteService,
  duplicateService: () => duplicateService,
  generateServiceSlug: () => generateServiceSlug,
  getServiceDetail: () => getServiceDetail,
  getServiceList: () => getServiceList,
  updateService: () => updateService
});
module.exports = __toCommonJS(ServiceManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
function mapRecordToItem(record) {
  return {
    service_id: record.id,
    service_title: record.title,
    service_slug: record.slug,
    service_description: record.description,
    service_iconUrl: record.iconUrl,
    service_imageUrl: record.imageUrl,
    service_benefitsJson: record.benefitsJson,
    service_displayOrder: record.displayOrder,
    service_status: record.status,
    service_createdAt: record.createdAt.toISOString(),
    service_updatedAt: record.updatedAt.toISOString()
  };
}
var getServiceList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page > 0 ? input.page : 1;
    const pageSize = input.pageSize > 0 ? input.pageSize : 20;
    const whereCondition = {};
    if (input.keyword && input.keyword.trim() !== "") {
      whereCondition.title = {
        contains: input.keyword.trim()
      };
    }
    if (input.status) {
      whereCondition.status = input.status;
    }
    const [total, records] = await import_prisma.default.$transaction([
      import_prisma.default.service.count({ where: whereCondition }),
      import_prisma.default.service.findMany({
        where: whereCondition,
        orderBy: [
          { displayOrder: "asc" },
          { createdAt: "asc" }
        ],
        skip: (page - 1) * pageSize,
        take: pageSize
      })
    ]);
    return {
      total,
      list: records.map(mapRecordToItem)
    };
  })
);
var getServiceDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const record = await import_prisma.default.service.findUnique({
      where: { id: input.service_id }
    });
    if (!record) {
      throw new Error("Service not found.");
    }
    return {
      service: mapRecordToItem(record)
    };
  })
);
var createService = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const existingSlug = await import_prisma.default.service.findUnique({
      where: { slug: input.service_slug }
    });
    if (existingSlug) {
      throw new Error("The slug is already in use. Please choose a different one.");
    }
    const newService = await import_prisma.default.service.create({
      data: {
        title: input.service_title.trim(),
        slug: input.service_slug.trim().toLowerCase(),
        description: input.service_description.trim(),
        iconUrl: input.service_iconUrl || null,
        imageUrl: input.service_imageUrl || null,
        benefitsJson: input.service_benefitsJson ? JSON.parse(JSON.stringify(input.service_benefitsJson)) : null,
        displayOrder: input.service_displayOrder,
        status: input.service_status
      }
    });
    return {
      service_id: newService.id
    };
  })
);
var updateService = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const existingService = await import_prisma.default.service.findUnique({
      where: { id: input.service_id }
    });
    if (!existingService) {
      throw new Error("Service not found.");
    }
    const existingSlug = await import_prisma.default.service.findFirst({
      where: {
        slug: input.service_slug.trim().toLowerCase(),
        id: { not: input.service_id }
      }
    });
    if (existingSlug) {
      throw new Error("The slug is already in use by another service.");
    }
    await import_prisma.default.service.update({
      where: { id: input.service_id },
      data: {
        title: input.service_title.trim(),
        slug: input.service_slug.trim().toLowerCase(),
        description: input.service_description.trim(),
        iconUrl: input.service_iconUrl !== void 0 ? input.service_iconUrl : existingService.iconUrl,
        imageUrl: input.service_imageUrl !== void 0 ? input.service_imageUrl : existingService.imageUrl,
        benefitsJson: input.service_benefitsJson !== void 0 ? input.service_benefitsJson ? JSON.parse(JSON.stringify(input.service_benefitsJson)) : null : existingService.benefitsJson,
        displayOrder: input.service_displayOrder,
        status: input.service_status
      }
    });
    return {
      success: true
    };
  })
);
var deleteService = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const existingService = await import_prisma.default.service.findUnique({
      where: { id: input.service_id }
    });
    if (!existingService) {
      throw new Error("Service not found.");
    }
    await import_prisma.default.service.delete({
      where: { id: input.service_id }
    });
    return {
      success: true
    };
  })
);
var duplicateService = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const sourceService = await import_prisma.default.service.findUnique({
      where: { id: input.service_id }
    });
    if (!sourceService) {
      throw new Error("Source service to duplicate not found.");
    }
    const newTitle = `${sourceService.title} Copy`.substring(0, 120);
    let baseSlug = `${sourceService.slug}-copy`.substring(0, 130);
    let newSlug = baseSlug;
    let suffix = 1;
    while (await import_prisma.default.service.findUnique({ where: { slug: newSlug } })) {
      newSlug = `${baseSlug}-${suffix}`;
      suffix++;
    }
    const newService = await import_prisma.default.service.create({
      data: {
        title: newTitle,
        slug: newSlug,
        description: sourceService.description,
        iconUrl: sourceService.iconUrl,
        imageUrl: sourceService.imageUrl,
        benefitsJson: sourceService.benefitsJson ? JSON.parse(JSON.stringify(sourceService.benefitsJson)) : null,
        displayOrder: sourceService.displayOrder,
        // Duplicates to same display order group
        status: "INACTIVE"
        // Safest status for an auto-duplicated record
      }
    });
    return {
      service_id: newService.id
    };
  })
);
var generateServiceSlug = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    let baseSlug = input.service_title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").substring(0, 130);
    if (!baseSlug) {
      baseSlug = "service";
    }
    let slug = baseSlug;
    let counter = 1;
    while (true) {
      const existing = await import_prisma.default.service.findUnique({ where: { slug } });
      if (!existing) {
        break;
      }
      slug = `${baseSlug}-${counter}`.substring(0, 140);
      counter++;
    }
    return {
      service_slug: slug
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createService,
  deleteService,
  duplicateService,
  generateServiceSlug,
  getServiceDetail,
  getServiceList,
  updateService
});
