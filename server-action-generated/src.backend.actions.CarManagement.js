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

// src/backend/actions/CarManagement.ts
var CarManagement_exports = {};
__export(CarManagement_exports, {
  createCar: () => createCar,
  deleteCar: () => deleteCar,
  getCarCategoryOptions: () => getCarCategoryOptions,
  getCarDetail: () => getCarDetail,
  getCarList: () => getCarList,
  updateCar: () => updateCar
});
module.exports = __toCommonJS(CarManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getCarCategoryOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const categories = await import_prisma.default.carcategory.findMany({
      orderBy: { displayOrder: "asc" },
      select: { id: true, name: true }
    });
    return categories.map((c) => ({
      value: c.id,
      label: c.name
    }));
  })
);
var getCarList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const skip = ((input.page || 1) - 1) * (input.pageSize || 20);
    const take = input.pageSize || 20;
    const whereClause = {};
    if (input.keyword) {
      whereClause.modelName = { contains: input.keyword };
    }
    if (input.categoryId) {
      whereClause.categoryId = input.categoryId;
    }
    if (input.status) {
      whereClause.status = input.status;
    }
    const [total, cars] = await Promise.all([
      import_prisma.default.car.count({ where: whereClause }),
      import_prisma.default.car.findMany({
        where: whereClause,
        include: {
          category: {
            select: { name: true }
          },
          _count: {
            select: {
              bookings: {
                where: { status: { in: ["PENDING", "CONFIRMED", "ACTIVE"] } }
              }
            }
          }
        },
        orderBy: [
          { sortOrder: "asc" },
          { createdAt: "desc" }
        ],
        skip,
        take
      })
    ]);
    const list = cars.map((car) => ({
      id: car.id,
      modelName: car.modelName,
      year: car.year,
      primaryImageUrl: car.primaryImageUrl,
      categoryId: car.categoryId,
      categoryName: car.category.name,
      transmission: car.transmission,
      fuelType: car.fuelType,
      seats: car.seats,
      dailyRate: car.dailyRate.toNumber(),
      depositAmount: car.depositAmount.toNumber(),
      status: car.status,
      hasActiveBookings: car._count.bookings > 0
    }));
    return { total, list };
  })
);
var getCarDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (id) => {
    const car = await import_prisma.default.car.findUnique({
      where: { id },
      include: {
        gallery: {
          orderBy: { sortOrder: "asc" }
        }
      }
    });
    if (!car) {
      throw new Error("Vehicle not found");
    }
    return {
      id: car.id,
      categoryId: car.categoryId,
      modelName: car.modelName,
      slug: car.slug,
      shortDescription: car.shortDescription,
      description: car.description,
      primaryImageUrl: car.primaryImageUrl,
      year: car.year,
      color: car.color,
      engine: car.engine,
      transmission: car.transmission,
      fuelType: car.fuelType,
      seats: car.seats,
      doors: car.doors,
      luggage: car.luggage,
      dailyRate: car.dailyRate.toNumber(),
      weeklyRate: car.weeklyRate?.toNumber() ?? null,
      monthlyRate: car.monthlyRate?.toNumber() ?? null,
      depositAmount: car.depositAmount.toNumber(),
      minimumAge: car.minimumAge,
      mileagePolicyText: car.mileagePolicyText,
      fuelPolicyText: car.fuelPolicyText,
      insuranceNote: car.insuranceNote,
      driverLicenseRequirement: car.driverLicenseRequirement,
      amenitiesJson: car.amenitiesJson,
      featured: car.featured,
      sortOrder: car.sortOrder,
      status: car.status,
      gallery: car.gallery.map((g) => ({
        id: g.id,
        imageUrl: g.imageUrl,
        altText: g.altText,
        sortOrder: g.sortOrder
      }))
    };
  })
);
var createCar = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const existingSlug = await import_prisma.default.car.findUnique({ where: { slug: input.slug } });
    if (existingSlug) {
      throw new Error("The URL slug is already in use. Please choose another.");
    }
    const createdCar = await import_prisma.default.car.create({
      data: {
        categoryId: input.categoryId,
        modelName: input.modelName,
        slug: input.slug,
        shortDescription: input.shortDescription,
        description: input.description,
        primaryImageUrl: input.primaryImageUrl,
        year: input.year,
        color: input.color,
        engine: input.engine,
        transmission: input.transmission,
        fuelType: input.fuelType,
        seats: input.seats,
        doors: input.doors,
        luggage: input.luggage,
        dailyRate: input.dailyRate,
        weeklyRate: input.weeklyRate ?? null,
        monthlyRate: input.monthlyRate ?? null,
        depositAmount: input.depositAmount,
        minimumAge: input.minimumAge,
        mileagePolicyText: input.mileagePolicyText,
        fuelPolicyText: input.fuelPolicyText,
        insuranceNote: input.insuranceNote,
        driverLicenseRequirement: input.driverLicenseRequirement,
        amenitiesJson: input.amenitiesJson,
        featured: input.featured,
        sortOrder: input.sortOrder,
        status: input.status,
        gallery: {
          create: input.gallery.map((g) => ({
            imageUrl: g.imageUrl,
            altText: g.altText,
            sortOrder: g.sortOrder
          }))
        }
      }
    });
    return { id: createdCar.id };
  })
);
var updateCar = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const existingSlug = await import_prisma.default.car.findUnique({ where: { slug: input.slug } });
    if (existingSlug && existingSlug.id !== input.id) {
      throw new Error("The URL slug is already in use by another vehicle.");
    }
    await import_prisma.default.$transaction(async (tx) => {
      await tx.car.update({
        where: { id: input.id },
        data: {
          categoryId: input.categoryId,
          modelName: input.modelName,
          slug: input.slug,
          shortDescription: input.shortDescription,
          description: input.description,
          primaryImageUrl: input.primaryImageUrl,
          year: input.year,
          color: input.color,
          engine: input.engine,
          transmission: input.transmission,
          fuelType: input.fuelType,
          seats: input.seats,
          doors: input.doors,
          luggage: input.luggage,
          dailyRate: input.dailyRate,
          weeklyRate: input.weeklyRate ?? null,
          monthlyRate: input.monthlyRate ?? null,
          depositAmount: input.depositAmount,
          minimumAge: input.minimumAge,
          mileagePolicyText: input.mileagePolicyText,
          fuelPolicyText: input.fuelPolicyText,
          insuranceNote: input.insuranceNote,
          driverLicenseRequirement: input.driverLicenseRequirement,
          amenitiesJson: input.amenitiesJson,
          featured: input.featured,
          sortOrder: input.sortOrder,
          status: input.status
        }
      });
      await tx.carimage.deleteMany({
        where: { carId: input.id }
      });
      if (input.gallery && input.gallery.length > 0) {
        await tx.carimage.createMany({
          data: input.gallery.map((g) => ({
            carId: input.id,
            imageUrl: g.imageUrl,
            altText: g.altText,
            sortOrder: g.sortOrder
          }))
        });
      }
    });
    return { id: input.id };
  })
);
var deleteCar = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const activeBookingsCount = await import_prisma.default.booking.count({
      where: {
        carId: input.id,
        status: { in: ["PENDING", "CONFIRMED", "ACTIVE"] }
      }
    });
    if (activeBookingsCount > 0) {
      throw new Error("Cannot delete this vehicle because it has active or pending bookings.");
    }
    await import_prisma.default.$transaction(async (tx) => {
      await tx.carimage.deleteMany({
        where: { carId: input.id }
      });
      await tx.car.delete({
        where: { id: input.id }
      });
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createCar,
  deleteCar,
  getCarCategoryOptions,
  getCarDetail,
  getCarList,
  updateCar
});
