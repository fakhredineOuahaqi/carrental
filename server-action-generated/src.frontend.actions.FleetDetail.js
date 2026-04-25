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

// src/frontend/actions/FleetDetail.ts
var FleetDetail_exports = {};
__export(FleetDetail_exports, {
  calculateBookingPrice: () => calculateBookingPrice,
  getActiveLocations: () => getActiveLocations,
  getFleetDetail: () => getFleetDetail,
  submitBooking: () => submitBooking
});
module.exports = __toCommonJS(FleetDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
function calculateRentalPrice(pickupDateStr, returnDateStr, dailyRate, weeklyRate, monthlyRate) {
  const pickup = new Date(pickupDateStr);
  const returnD = new Date(returnDateStr);
  if (isNaN(pickup.getTime()) || isNaN(returnD.getTime())) {
    throw new Error("Invalid dates provided.");
  }
  if (returnD.getTime() <= pickup.getTime()) {
    throw new Error("Return date must be strictly after pickup date.");
  }
  const msDiff = returnD.getTime() - pickup.getTime();
  let totalDays = Math.ceil(msDiff / (1e3 * 60 * 60 * 24));
  if (totalDays < 1) totalDays = 1;
  let rateType = "DAILY";
  let rateAmount = dailyRate;
  let totalPrice = 0;
  if (totalDays >= 30 && monthlyRate !== null) {
    rateType = "MONTHLY";
    rateAmount = monthlyRate;
    const months = Math.floor(totalDays / 30);
    const remainderDays = totalDays % 30;
    totalPrice = monthlyRate * months + dailyRate * remainderDays;
  } else if (totalDays >= 7 && weeklyRate !== null) {
    rateType = "WEEKLY";
    rateAmount = weeklyRate;
    const weeks = Math.floor(totalDays / 7);
    const remainderDays = totalDays % 7;
    totalPrice = weeklyRate * weeks + dailyRate * remainderDays;
  } else {
    rateType = "DAILY";
    rateAmount = dailyRate;
    totalPrice = dailyRate * totalDays;
  }
  return { totalDays, rateType, rateAmount, totalPrice };
}
async function generateUniqueBookingCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let isUnique = false;
  let code = "";
  while (!isUnique) {
    const today = /* @__PURE__ */ new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    let randomPart = "";
    for (let i = 0; i < 4; i++) {
      randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    code = `BK${yyyy}${mm}${dd}${randomPart}`;
    const existing = await import_prisma.default.booking.findUnique({
      where: { bookingCode: code }
    });
    if (!existing) {
      isUnique = true;
    }
  }
  return code;
}
var getFleetDetail = (0, import_action_utils.withResult)(async (input) => {
  const car = await import_prisma.default.car.findUnique({
    where: { slug: input.car_slug },
    include: {
      category: true,
      gallery: {
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
      }
    }
  });
  if (!car) {
    throw new Error("Vehicle not found.");
  }
  const relatedCars = await import_prisma.default.car.findMany({
    where: {
      categoryId: car.categoryId,
      status: "AVAILABLE",
      id: { not: car.id }
    },
    orderBy: { sortOrder: "asc" },
    take: 4,
    include: {
      category: true
    }
  });
  return {
    car: {
      car_id: car.id,
      category_id: car.categoryId,
      category_name: car.category.name,
      model_name: car.modelName,
      slug: car.slug,
      short_description: car.shortDescription,
      description: car.description,
      primary_image_url: car.primaryImageUrl,
      year: car.year,
      color: car.color,
      engine: car.engine,
      transmission: car.transmission,
      fuel_type: car.fuelType,
      seats: car.seats,
      doors: car.doors,
      luggage: car.luggage,
      daily_rate: car.dailyRate.toNumber(),
      weekly_rate: car.weeklyRate?.toNumber() ?? null,
      monthly_rate: car.monthlyRate?.toNumber() ?? null,
      deposit_amount: car.depositAmount.toNumber(),
      minimum_age: car.minimumAge,
      mileage_policy_text: car.mileagePolicyText,
      fuel_policy_text: car.fuelPolicyText,
      insurance_note: car.insuranceNote,
      driver_license_requirement: car.driverLicenseRequirement,
      amenities: car.amenitiesJson,
      status: car.status,
      gallery: car.gallery.map((img) => ({
        image_id: img.id,
        image_url: img.imageUrl,
        alt_text: img.altText
      }))
    },
    related_cars: relatedCars.map((rc) => ({
      car_id: rc.id,
      car_slug: rc.slug,
      model_name: rc.modelName,
      primary_image_url: rc.primaryImageUrl,
      category_name: rc.category.name,
      seats: rc.seats,
      transmission: rc.transmission,
      fuel_type: rc.fuelType,
      daily_rate: rc.dailyRate.toNumber()
    }))
  };
});
var getActiveLocations = (0, import_action_utils.withResult)(async () => {
  const locations = await import_prisma.default.location.findMany({
    where: { status: "ACTIVE" },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }]
  });
  return {
    locations: locations.map((loc) => ({
      location_id: loc.id,
      name: loc.name,
      city_name: loc.cityName,
      is_airport: loc.isAirport,
      airport_code: loc.airportCode
    }))
  };
});
var calculateBookingPrice = (0, import_action_utils.withResult)(async (input) => {
  const car = await import_prisma.default.car.findUnique({
    where: { id: input.car_id }
  });
  if (!car) {
    throw new Error("Vehicle not found.");
  }
  const { totalDays, rateType, rateAmount, totalPrice } = calculateRentalPrice(
    input.pickup_date,
    input.return_date,
    car.dailyRate.toNumber(),
    car.weeklyRate?.toNumber() ?? null,
    car.monthlyRate?.toNumber() ?? null
  );
  return {
    total_days: totalDays,
    rate_type: rateType,
    rate_amount: rateAmount,
    total_price: totalPrice,
    deposit_amount: car.depositAmount.toNumber()
  };
});
var submitBooking = (0, import_action_utils.requireRole)([import_action_utils.UserRole.CUSTOMER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const member = await import_prisma.default.member.findUnique({
      where: { id: userId }
    });
    if (!member || member.status !== "ACTIVE") {
      throw new Error("Your account is inactive or does not exist.");
    }
    const pickupDateObj = new Date(input.pickup_date);
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    if (pickupDateObj.getTime() < today.getTime()) {
      throw new Error("Pickup date cannot be in the past.");
    }
    const car = await import_prisma.default.car.findUnique({
      where: { id: input.car_id }
    });
    if (!car) {
      throw new Error("Vehicle not found.");
    }
    if (car.status !== "AVAILABLE") {
      throw new Error("This vehicle is currently not available for booking.");
    }
    const locations = await import_prisma.default.location.findMany({
      where: {
        id: { in: [input.pickup_location_id, input.dropoff_location_id] },
        status: "ACTIVE"
      }
    });
    const pickupLoc = locations.find((l) => l.id === input.pickup_location_id);
    const dropoffLoc = locations.find((l) => l.id === input.dropoff_location_id);
    if (!pickupLoc || !dropoffLoc) {
      throw new Error("One or both selected locations are inactive or invalid.");
    }
    const { totalDays, rateType, rateAmount, totalPrice } = calculateRentalPrice(
      input.pickup_date,
      input.return_date,
      car.dailyRate.toNumber(),
      car.weeklyRate?.toNumber() ?? null,
      car.monthlyRate?.toNumber() ?? null
    );
    const bookingCode = await generateUniqueBookingCode();
    const booking = await import_prisma.default.booking.create({
      data: {
        bookingCode,
        member: { connect: { id: userId } },
        car: { connect: { id: car.id } },
        pickupLocation: { connect: { id: pickupLoc.id } },
        dropoffLocation: { connect: { id: dropoffLoc.id } },
        pickupDate: pickupDateObj,
        returnDate: new Date(input.return_date),
        totalDays,
        oneWay: pickupLoc.id !== dropoffLoc.id,
        rateType,
        rateAmount,
        totalPrice,
        depositAmount: car.depositAmount,
        customerNameSnapshot: member.name || member.account,
        customerEmailSnapshot: member.email,
        customerPhoneSnapshot: member.phone,
        status: "PENDING"
      }
    });
    return {
      booking_id: booking.id,
      booking_code: booking.bookingCode
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  calculateBookingPrice,
  getActiveLocations,
  getFleetDetail,
  submitBooking
});
