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

// src/frontend/actions/CustomerBookingDetail.ts
var CustomerBookingDetail_exports = {};
__export(CustomerBookingDetail_exports, {
  cancelCustomerBooking: () => cancelCustomerBooking,
  getCustomerBookingDetail: () => getCustomerBookingDetail
});
module.exports = __toCommonJS(CustomerBookingDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getCustomerBookingDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.CUSTOMER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const booking = await import_prisma.default.booking.findFirst({
      where: {
        id: input.booking_id,
        memberId: userId
      },
      include: {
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
      throw new Error("Booking not found or you do not have permission to view it.");
    }
    return {
      detail: {
        booking_id: booking.id,
        booking_code: booking.bookingCode,
        booking_status: booking.status,
        car_primary_image_url: booking.car.primaryImageUrl,
        car_category_name: booking.car.category.name,
        car_model_name: booking.car.modelName,
        car_transmission: booking.car.transmission,
        car_fuel_type: booking.car.fuelType,
        car_seats: booking.car.seats,
        booking_total_days: booking.totalDays,
        booking_rate_type: booking.rateType,
        booking_one_way: booking.oneWay,
        pickup_location_name: booking.pickupLocation.name,
        pickup_date: booking.pickupDate.toISOString(),
        dropoff_location_name: booking.dropoffLocation.name,
        dropoff_date: booking.returnDate.toISOString(),
        booking_rate_amount: booking.rateAmount.toNumber(),
        booking_deposit_amount: booking.depositAmount.toNumber(),
        booking_total_price: booking.totalPrice.toNumber(),
        customer_name_snapshot: booking.customerNameSnapshot,
        customer_email_snapshot: booking.customerEmailSnapshot,
        customer_phone_snapshot: booking.customerPhoneSnapshot
      }
    };
  })
);
var cancelCustomerBooking = (0, import_action_utils.requireRole)([import_action_utils.UserRole.CUSTOMER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const booking = await import_prisma.default.booking.findFirst({
      where: {
        id: input.booking_id,
        memberId: userId
      },
      select: {
        id: true,
        status: true
      }
    });
    if (!booking) {
      throw new Error("Booking not found or you do not have permission to modify it.");
    }
    if (booking.status !== "PENDING" && booking.status !== "CONFIRMED") {
      throw new Error("Cancellation is only available when the booking status is PENDING or CONFIRMED.");
    }
    await import_prisma.default.booking.update({
      where: {
        id: booking.id
      },
      data: {
        status: "CANCELLED"
      }
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  cancelCustomerBooking,
  getCustomerBookingDetail
});
