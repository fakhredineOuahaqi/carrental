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

// src/backend/actions/LocationManagement.ts
var LocationManagement_exports = {};
__export(LocationManagement_exports, {
  deleteLocation: () => deleteLocation,
  getLocationById: () => getLocationById,
  getLocationList: () => getLocationList,
  saveLocation: () => saveLocation
});
module.exports = __toCommonJS(LocationManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
function generateSlug(text) {
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
var getLocationList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { keyword, status, page = 1, pageSize = 20 } = input;
    const skip = (Math.max(1, page) - 1) * pageSize;
    const take = pageSize;
    const where = {};
    if (status) {
      where.status = status;
    }
    if (keyword && keyword.trim()) {
      where.OR = [
        { name: { contains: keyword.trim() } },
        { cityName: { contains: keyword.trim() } }
      ];
    }
    const [total, records] = await import_prisma.default.$transaction([
      import_prisma.default.location.count({ where }),
      import_prisma.default.location.findMany({
        where,
        skip,
        take,
        orderBy: [
          { displayOrder: "asc" },
          { createdAt: "asc" }
        ]
      })
    ]);
    const list = records.map((record) => ({
      location_id: record.id,
      location_name: record.name,
      location_slug: record.slug,
      location_cityName: record.cityName,
      location_address: record.address,
      location_isAirport: record.isAirport,
      location_airportName: record.airportName,
      location_airportCode: record.airportCode,
      location_status: record.status,
      location_imageUrl: record.imageUrl,
      location_description: record.description,
      location_shortNote: record.shortNote,
      display_order: record.displayOrder
    }));
    return { total, list };
  })
);
var getLocationById = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (locationId) => {
    const record = await import_prisma.default.location.findUnique({
      where: { id: locationId }
    });
    if (!record) {
      throw new Error("Location not found");
    }
    return {
      location_id: record.id,
      location_name: record.name,
      location_slug: record.slug,
      location_cityName: record.cityName,
      location_address: record.address,
      location_isAirport: record.isAirport,
      location_airportName: record.airportName,
      location_airportCode: record.airportCode,
      location_status: record.status,
      location_imageUrl: record.imageUrl,
      location_description: record.description,
      location_shortNote: record.shortNote,
      display_order: record.displayOrder
    };
  })
);
var saveLocation = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const isAirport = typeof input.location_isAirport === "boolean" ? input.location_isAirport : false;
    const airportName = isAirport && input.location_airportName?.trim() ? input.location_airportName.trim() : null;
    const airportCode = isAirport && input.location_airportCode?.trim() ? input.location_airportCode.trim().toUpperCase() : null;
    if (isAirport && (!airportName || !airportCode)) {
      throw new Error("Airport name and code are required for an airport location.");
    }
    const data = {
      name: input.location_name.trim(),
      cityName: input.location_cityName.trim(),
      address: input.location_address?.trim() || null,
      isAirport,
      airportName,
      airportCode,
      status: input.location_status === "ACTIVE" ? "ACTIVE" : "INACTIVE",
      imageUrl: input.location_imageUrl?.trim() || null,
      description: input.location_description?.trim() || null,
      shortNote: input.location_shortNote?.trim() || null
    };
    let savedRecord;
    if (input.location_id) {
      const existing = await import_prisma.default.location.findUnique({
        where: { id: input.location_id }
      });
      if (!existing) {
        throw new Error("Target location not found.");
      }
      const duplicateName = await import_prisma.default.location.findUnique({
        where: { name: data.name }
      });
      if (duplicateName && duplicateName.id !== input.location_id) {
        throw new Error("A location with this name already exists.");
      }
      savedRecord = await import_prisma.default.location.update({
        where: { id: input.location_id },
        data
      });
    } else {
      const duplicateName = await import_prisma.default.location.findUnique({
        where: { name: data.name }
      });
      if (duplicateName) {
        throw new Error("A location with this name already exists.");
      }
      let slug = generateSlug(data.name);
      const duplicateSlug = await import_prisma.default.location.findUnique({ where: { slug } });
      if (duplicateSlug) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }
      savedRecord = await import_prisma.default.location.create({
        data: {
          ...data,
          slug,
          displayOrder: 0
        }
      });
    }
    return {
      location_id: savedRecord.id,
      location_name: savedRecord.name,
      location_slug: savedRecord.slug,
      location_cityName: savedRecord.cityName,
      location_address: savedRecord.address,
      location_isAirport: savedRecord.isAirport,
      location_airportName: savedRecord.airportName,
      location_airportCode: savedRecord.airportCode,
      location_status: savedRecord.status,
      location_imageUrl: savedRecord.imageUrl,
      location_description: savedRecord.description,
      location_shortNote: savedRecord.shortNote,
      display_order: savedRecord.displayOrder
    };
  })
);
var deleteLocation = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { location_id } = input;
    const existingLocation = await import_prisma.default.location.findUnique({
      where: { id: location_id }
    });
    if (!existingLocation) {
      throw new Error("Location not found");
    }
    const blockingBookingsCount = await import_prisma.default.booking.count({
      where: {
        OR: [
          { pickupLocationId: location_id },
          { dropoffLocationId: location_id }
        ],
        status: {
          in: ["PENDING", "CONFIRMED", "ACTIVE"]
        }
      }
    });
    if (blockingBookingsCount > 0) {
      throw new Error("Cannot delete location because it is tied to active, confirmed, or pending bookings.");
    }
    await import_prisma.default.location.delete({
      where: { id: location_id }
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  deleteLocation,
  getLocationById,
  getLocationList,
  saveLocation
});
