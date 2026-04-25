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

// src/backend/actions/BookingManagement.ts
var BookingManagement_exports = {};
__export(BookingManagement_exports, {
  getBookingExportList: () => getBookingExportList,
  getBookingList: () => getBookingList
});
module.exports = __toCommonJS(BookingManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getBookingList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20;
    const skip = (page - 1) * pageSize;
    const statusFilter = input.status ? input.status.toUpperCase() : void 0;
    const whereCondition = {
      ...statusFilter && { status: statusFilter },
      ...input.keyword && {
        OR: [
          { bookingCode: { contains: input.keyword } },
          { member: { account: { contains: input.keyword } } }
        ]
      }
    };
    const [total, data] = await import_prisma.default.$transaction([
      import_prisma.default.booking.count({ where: whereCondition }),
      import_prisma.default.booking.findMany({
        where: whereCondition,
        skip,
        take: pageSize,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          bookingCode: true,
          customerNameSnapshot: true,
          customerEmailSnapshot: true,
          pickupDate: true,
          returnDate: true,
          totalPrice: true,
          status: true,
          member: {
            select: { account: true }
          },
          car: {
            select: { modelName: true, primaryImageUrl: true }
          },
          pickupLocation: {
            select: { name: true }
          },
          dropoffLocation: {
            select: { name: true }
          }
        }
      })
    ]);
    const list = data.map((item) => ({
      booking_id: item.id,
      booking_code: item.bookingCode,
      customer_name: item.customerNameSnapshot,
      customer_email: item.customerEmailSnapshot,
      customer_account: item.member?.account ?? "",
      car_model_name: item.car?.modelName ?? "",
      car_image_url: item.car?.primaryImageUrl ?? "",
      pickup_date: item.pickupDate.toISOString(),
      pickup_location_name: item.pickupLocation?.name ?? "",
      return_date: item.returnDate.toISOString(),
      dropoff_location_name: item.dropoffLocation?.name ?? "",
      total_price: item.totalPrice.toNumber(),
      booking_status: item.status
    }));
    return { list, total };
  })
);
var getBookingExportList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const statusFilter = input.status ? input.status.toUpperCase() : void 0;
    const whereCondition = {
      ...statusFilter && { status: statusFilter },
      ...input.keyword && {
        OR: [
          { bookingCode: { contains: input.keyword } },
          { member: { account: { contains: input.keyword } } }
        ]
      }
    };
    const data = await import_prisma.default.booking.findMany({
      where: whereCondition,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        bookingCode: true,
        customerNameSnapshot: true,
        customerEmailSnapshot: true,
        pickupDate: true,
        returnDate: true,
        totalPrice: true,
        status: true,
        member: {
          select: { account: true }
        },
        car: {
          select: { modelName: true, primaryImageUrl: true }
        },
        pickupLocation: {
          select: { name: true }
        },
        dropoffLocation: {
          select: { name: true }
        }
      }
    });
    const list = data.map((item) => ({
      booking_id: item.id,
      booking_code: item.bookingCode,
      customer_name: item.customerNameSnapshot,
      customer_email: item.customerEmailSnapshot,
      customer_account: item.member?.account ?? "",
      car_model_name: item.car?.modelName ?? "",
      car_image_url: item.car?.primaryImageUrl ?? "",
      pickup_date: item.pickupDate.toISOString(),
      pickup_location_name: item.pickupLocation?.name ?? "",
      return_date: item.returnDate.toISOString(),
      dropoff_location_name: item.dropoffLocation?.name ?? "",
      total_price: item.totalPrice.toNumber(),
      booking_status: item.status
    }));
    return { list };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getBookingExportList,
  getBookingList
});
