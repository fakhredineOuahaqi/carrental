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

// src/frontend/actions/CustomerDashboard.ts
var CustomerDashboard_exports = {};
__export(CustomerDashboard_exports, {
  getDashboardStats: () => getDashboardStats,
  getRecentBookings: () => getRecentBookings
});
module.exports = __toCommonJS(CustomerDashboard_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getDashboardStats = (0, import_action_utils.requireRole)([import_action_utils.UserRole.CUSTOMER])(
  (0, import_action_utils.withResult)(async () => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const member = await import_prisma.default.member.findUnique({
      where: { id: userId },
      select: { name: true }
    });
    if (!member) {
      throw new Error("Customer account not found.");
    }
    const [activeCount, completedCount, cancelledCount, totalCount] = await Promise.all([
      import_prisma.default.booking.count({
        where: {
          memberId: userId,
          status: { in: ["PENDING", "CONFIRMED", "ACTIVE"] }
        }
      }),
      import_prisma.default.booking.count({
        where: {
          memberId: userId,
          status: "COMPLETED"
        }
      }),
      import_prisma.default.booking.count({
        where: {
          memberId: userId,
          status: "CANCELLED"
        }
      }),
      import_prisma.default.booking.count({
        where: {
          memberId: userId
        }
      })
    ]);
    return {
      memberName: member.name,
      activeCount,
      completedCount,
      cancelledCount,
      totalCount
    };
  })
);
var getRecentBookings = (0, import_action_utils.requireRole)([import_action_utils.UserRole.CUSTOMER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20;
    const skip = (page - 1) * pageSize;
    const [items, total] = await Promise.all([
      import_prisma.default.booking.findMany({
        where: { memberId: userId },
        orderBy: { createdAt: "desc" },
        skip,
        take: pageSize,
        select: {
          id: true,
          bookingCode: true,
          pickupDate: true,
          returnDate: true,
          status: true,
          car: {
            select: {
              modelName: true,
              primaryImageUrl: true
            }
          },
          pickupLocation: {
            select: { cityName: true }
          },
          dropoffLocation: {
            select: { cityName: true }
          }
        }
      }),
      import_prisma.default.booking.count({
        where: { memberId: userId }
      })
    ]);
    const list = items.map((item) => ({
      id: item.id,
      bookingCode: item.bookingCode,
      carPrimaryImageUrl: item.car.primaryImageUrl,
      carModelName: item.car.modelName,
      pickupDate: item.pickupDate.toISOString(),
      returnDate: item.returnDate.toISOString(),
      pickupCityName: item.pickupLocation.cityName,
      dropoffCityName: item.dropoffLocation.cityName,
      status: item.status
    }));
    return {
      list,
      total
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getDashboardStats,
  getRecentBookings
});
