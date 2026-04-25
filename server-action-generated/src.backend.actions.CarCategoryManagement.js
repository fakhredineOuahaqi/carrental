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

// src/backend/actions/CarCategoryManagement.ts
var CarCategoryManagement_exports = {};
__export(CarCategoryManagement_exports, {
  deleteCarCategory: () => deleteCarCategory,
  getCarCategoryList: () => getCarCategoryList,
  saveCarCategory: () => saveCarCategory
});
module.exports = __toCommonJS(CarCategoryManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getCarCategoryList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.pageSize && input.pageSize > 0 ? input.pageSize : 20;
    const skip = (page - 1) * pageSize;
    const whereCondition = input.searchKeyword ? { name: { contains: input.searchKeyword } } : {};
    const orderBy = input.sortBy === "name" ? [{ name: "asc" }] : [{ displayOrder: "asc" }, { createdAt: "asc" }];
    const [items, total] = await Promise.all([
      import_prisma.default.carcategory.findMany({
        where: whereCondition,
        skip,
        take: pageSize,
        orderBy,
        include: {
          _count: {
            select: { cars: true }
          }
        }
      }),
      import_prisma.default.carcategory.count({
        where: whereCondition
      })
    ]);
    const list = items.map((item) => ({
      carcategory_id: item.id,
      carcategory_name: item.name,
      carcategory_slug: item.slug,
      carcategory_description: item.description,
      carcategory_imageUrl: item.imageUrl,
      carcategory_displayOrder: item.displayOrder,
      car_count: item._count.cars
    }));
    return {
      list,
      total
    };
  })
);
var saveCarCategory = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!input.carcategory_name?.trim()) {
      throw new Error("Category name is required");
    }
    if (!input.carcategory_slug?.trim()) {
      throw new Error("Category slug is required");
    }
    const nameToSave = input.carcategory_name.trim();
    const slugToSave = input.carcategory_slug.trim().toLowerCase();
    const nameCheckWhere = {
      name: nameToSave,
      ...input.carcategory_id ? { id: { not: input.carcategory_id } } : {}
    };
    const existingName = await import_prisma.default.carcategory.findFirst({ where: nameCheckWhere });
    if (existingName) {
      throw new Error("A category with this name already exists.");
    }
    const slugCheckWhere = {
      slug: slugToSave,
      ...input.carcategory_id ? { id: { not: input.carcategory_id } } : {}
    };
    const existingSlug = await import_prisma.default.carcategory.findFirst({ where: slugCheckWhere });
    if (existingSlug) {
      throw new Error("A category with this slug already exists. Please choose a different slug.");
    }
    let savedCategoryId = "";
    if (input.carcategory_id) {
      const updated = await import_prisma.default.carcategory.update({
        where: { id: input.carcategory_id },
        data: {
          name: nameToSave,
          slug: slugToSave,
          description: input.carcategory_description ?? null,
          imageUrl: input.carcategory_imageUrl ?? null,
          displayOrder: input.carcategory_displayOrder
        }
      });
      savedCategoryId = updated.id;
    } else {
      const created = await import_prisma.default.carcategory.create({
        data: {
          name: nameToSave,
          slug: slugToSave,
          description: input.carcategory_description ?? null,
          imageUrl: input.carcategory_imageUrl ?? null,
          displayOrder: input.carcategory_displayOrder
        }
      });
      savedCategoryId = created.id;
    }
    return {
      success: true,
      carcategory_id: savedCategoryId
    };
  })
);
var deleteCarCategory = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!input.carcategory_id) {
      throw new Error("Invalid Category ID");
    }
    const associatedCarsCount = await import_prisma.default.car.count({
      where: { categoryId: input.carcategory_id }
    });
    if (associatedCarsCount > 0) {
      throw new Error(`Cannot delete: ${associatedCarsCount} cars currently assigned to this category.`);
    }
    await import_prisma.default.carcategory.delete({
      where: { id: input.carcategory_id }
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  deleteCarCategory,
  getCarCategoryList,
  saveCarCategory
});
