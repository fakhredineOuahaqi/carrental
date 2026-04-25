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

// src/frontend/actions/Fleet.ts
var Fleet_exports = {};
__export(Fleet_exports, {
  getFleetCars: () => getFleetCars,
  getFleetPageFilters: () => getFleetPageFilters
});
module.exports = __toCommonJS(Fleet_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getFleetPageFilters = (0, import_action_utils.withResult)(async () => {
  const [locations, categories, priceAgg] = await import_prisma.default.$transaction([
    import_prisma.default.location.findMany({
      where: { status: "ACTIVE" },
      select: { id: true, name: true },
      orderBy: { displayOrder: "asc" }
    }),
    import_prisma.default.carcategory.findMany({
      select: { id: true, name: true },
      orderBy: { displayOrder: "asc" }
    }),
    import_prisma.default.car.aggregate({
      where: { status: "AVAILABLE" },
      _min: { dailyRate: true },
      _max: { dailyRate: true }
    })
  ]);
  const seatsGroups = await import_prisma.default.car.groupBy({
    by: ["seats"],
    where: { status: "AVAILABLE" },
    orderBy: { seats: "asc" }
  });
  return {
    filters: {
      locations: locations.map((l) => ({
        location_id: l.id,
        location_name: l.name
      })),
      categories: categories.map((c) => ({
        category_id: c.id,
        category_name: c.name
      })),
      seatsOptions: seatsGroups.map((s) => s.seats),
      priceRange: {
        min: priceAgg._min.dailyRate ? priceAgg._min.dailyRate.toNumber() : 0,
        max: priceAgg._max.dailyRate ? priceAgg._max.dailyRate.toNumber() : 1e3
      }
    }
  };
});
var getFleetCars = (0, import_action_utils.withResult)(async (input) => {
  const {
    categoryId,
    pickupDate,
    returnDate,
    transmission,
    fuelType,
    seats,
    minPrice,
    maxPrice,
    page = 1,
    page_size = 9
  } = input;
  const where = {
    status: "AVAILABLE"
    // 约束域：车队列表仅展示 AVAILABLE 的车辆
  };
  if (categoryId) {
    where.categoryId = categoryId;
  }
  if (transmission) {
    where.transmission = transmission.toUpperCase();
  }
  if (fuelType) {
    where.fuelType = fuelType.toUpperCase();
  }
  if (seats) {
    where.seats = seats;
  }
  if (minPrice !== void 0 || maxPrice !== void 0) {
    where.dailyRate = {};
    if (minPrice !== void 0) where.dailyRate.gte = minPrice;
    if (maxPrice !== void 0) where.dailyRate.lte = maxPrice;
  }
  if (pickupDate && returnDate) {
    const pDate = new Date(pickupDate);
    const rDate = new Date(returnDate);
    if (!isNaN(pDate.getTime()) && !isNaN(rDate.getTime())) {
      where.bookings = {
        none: {
          status: { in: ["PENDING", "CONFIRMED", "ACTIVE"] },
          pickupDate: { lt: rDate },
          returnDate: { gt: pDate }
        }
      };
    }
  }
  const skip = (page - 1) * page_size;
  const take = page_size;
  const [total, cars] = await import_prisma.default.$transaction([
    import_prisma.default.car.count({ where }),
    import_prisma.default.car.findMany({
      where,
      skip,
      take,
      orderBy: { sortOrder: "asc" },
      select: {
        id: true,
        slug: true,
        primaryImageUrl: true,
        modelName: true,
        year: true,
        color: true,
        transmission: true,
        fuelType: true,
        seats: true,
        luggage: true,
        dailyRate: true,
        category: {
          select: { name: true }
        }
      }
    })
  ]);
  return {
    total,
    list: cars.map((car) => ({
      car_id: car.id,
      car_slug: car.slug,
      car_primaryImageUrl: car.primaryImageUrl,
      car_modelName: car.modelName,
      car_year: car.year,
      car_color: car.color,
      car_transmission: car.transmission,
      car_fuelType: car.fuelType,
      car_seats: car.seats,
      car_luggage: car.luggage,
      car_dailyRate: car.dailyRate.toNumber(),
      category_name: car.category.name
    }))
  };
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getFleetCars,
  getFleetPageFilters
});
