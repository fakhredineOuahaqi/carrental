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

// src/frontend/actions/CustomerBookings.ts
var CustomerBookings_exports = {};
__export(CustomerBookings_exports, {
  getCustomerBookings: () => getCustomerBookings
});
module.exports = __toCommonJS(CustomerBookings_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getCustomerBookings = (0, import_action_utils.requireRole)([import_action_utils.UserRole.CUSTOMER])(
  (0, import_action_utils.withResult)(async (input) => {
    const userId = (0, import_action_utils.getUserId)();
    const { status, page = 1, page_size = 20 } = input;
    const skip = (page - 1) * page_size;
    const take = page_size;
    const whereClause = {
      memberId: userId
    };
    if (status && status !== "ALL") {
      whereClause.status = status.toUpperCase();
    }
    const [total, records] = await import_prisma.default.$transaction([
      import_prisma.default.booking.count({ where: whereClause }),
      import_prisma.default.booking.findMany({
        where: whereClause,
        skip,
        take,
        orderBy: {
          createdAt: "desc"
          // 默认按创建时间倒序（最新的预订排前面）
        },
        select: {
          id: true,
          bookingCode: true,
          status: true,
          pickupDate: true,
          returnDate: true,
          totalPrice: true,
          car: {
            select: {
              modelName: true,
              primaryImageUrl: true
            }
          },
          pickupLocation: {
            select: {
              name: true
            }
          },
          dropoffLocation: {
            select: {
              name: true
            }
          }
        }
      })
    ]);
    const list = records.map((record) => ({
      booking_id: record.id,
      booking_code: record.bookingCode,
      booking_status: record.status,
      booking_pickup_date: record.pickupDate.toISOString(),
      booking_return_date: record.returnDate.toISOString(),
      booking_total_price: record.totalPrice.toString(),
      // Decimal 转换为字符串供前端展示
      car_model_name: record.car.modelName,
      car_primary_image_url: record.car.primaryImageUrl,
      pickup_location_name: record.pickupLocation.name,
      dropoff_location_name: record.dropoffLocation.name
    }));
    return {
      list,
      total
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getCustomerBookings
});
