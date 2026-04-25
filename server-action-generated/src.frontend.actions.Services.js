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

// src/frontend/actions/Services.ts
var Services_exports = {};
__export(Services_exports, {
  getActiveServiceList: () => getActiveServiceList
});
module.exports = __toCommonJS(Services_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getActiveServiceList = (0, import_action_utils.withResult)(
  async (input) => {
    (0, import_action_utils.tryGetAuthContext)();
    const services = await import_prisma.default.service.findMany({
      where: {
        status: "ACTIVE"
      },
      orderBy: [
        { displayOrder: "asc" },
        { createdAt: "asc" }
      ],
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        iconUrl: true,
        imageUrl: true,
        benefitsJson: true,
        displayOrder: true
      }
    });
    const list = services.map((s) => ({
      service_id: s.id,
      service_title: s.title,
      service_slug: s.slug,
      service_description: s.description,
      service_iconUrl: s.iconUrl,
      service_imageUrl: s.imageUrl,
      service_benefitsJson: s.benefitsJson ? s.benefitsJson : null,
      service_displayOrder: s.displayOrder
    }));
    return {
      list
    };
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getActiveServiceList
});
