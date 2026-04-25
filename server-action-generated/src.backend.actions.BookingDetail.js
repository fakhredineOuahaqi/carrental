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

// src/backend/actions/BookingDetail.ts
var BookingDetail_exports = {};
__export(BookingDetail_exports, {
  getBookingDetail: () => getBookingDetail,
  updateAdminNotes: () => updateAdminNotes,
  updateBookingStatus: () => updateBookingStatus
});
module.exports = __toCommonJS(BookingDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getBookingDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const booking = await import_prisma.default.booking.findUnique({
      where: { id: input.booking_id },
      include: {
        member: true,
        car: {
          include: {
            category: true
          }
        },
        pickupLocation: true,
        dropoffLocation: true
      }
    });
    if (!booking) {
      throw new Error("Booking not found");
    }
    const detail = {
      booking_id: booking.id,
      booking_code: booking.bookingCode,
      booking_status: booking.status,
      pickup_date: booking.pickupDate.toISOString(),
      return_date: booking.returnDate.toISOString(),
      total_days: booking.totalDays,
      one_way: booking.oneWay,
      customer_message: booking.customerMessage,
      pickup_location_name: booking.pickupLocation.name,
      pickup_is_airport: booking.pickupLocation.isAirport,
      dropoff_location_name: booking.dropoffLocation.name,
      dropoff_is_airport: booking.dropoffLocation.isAirport,
      customer_name: booking.customerNameSnapshot,
      customer_email: booking.customerEmailSnapshot,
      customer_phone: booking.customerPhoneSnapshot,
      member_account: booking.member.account,
      car_id: booking.car.id,
      car_model_name: booking.car.modelName,
      car_primary_image_url: booking.car.primaryImageUrl,
      car_category_name: booking.car.category.name,
      car_transmission: booking.car.transmission,
      car_fuel_type: booking.car.fuelType,
      rate_type: booking.rateType,
      rate_amount: booking.rateAmount.toNumber(),
      total_price: booking.totalPrice.toNumber(),
      deposit_amount: booking.depositAmount.toNumber(),
      admin_notes: booking.adminNotes
    };
    return { detail };
  })
);
var updateBookingStatus = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { booking_id, booking_status: newStatus } = input;
    const booking = await import_prisma.default.booking.findUnique({
      where: { id: booking_id },
      select: { status: true }
    });
    if (!booking) {
      throw new Error("Booking not found");
    }
    const currentStatus = booking.status;
    const allowedTransitions = {
      "PENDING": ["CONFIRMED", "CANCELLED"],
      "CONFIRMED": ["ACTIVE", "CANCELLED"],
      "ACTIVE": ["COMPLETED", "CANCELLED"],
      "COMPLETED": [],
      "CANCELLED": []
    };
    if (!allowedTransitions[currentStatus].includes(newStatus)) {
      throw new Error(`Invalid status transition from ${currentStatus} to ${newStatus}`);
    }
    await import_prisma.default.booking.update({
      where: { id: booking_id },
      data: { status: newStatus }
    });
    return { success: true };
  })
);
var updateAdminNotes = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { booking_id, admin_notes } = input;
    const booking = await import_prisma.default.booking.findUnique({
      where: { id: booking_id },
      select: { id: true }
    });
    if (!booking) {
      throw new Error("Booking not found");
    }
    await import_prisma.default.booking.update({
      where: { id: booking_id },
      data: { adminNotes: admin_notes }
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getBookingDetail,
  updateAdminNotes,
  updateBookingStatus
});
