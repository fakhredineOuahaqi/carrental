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

// src/backend/actions/AdminDashboard.ts
var AdminDashboard_exports = {};
__export(AdminDashboard_exports, {
  exportAdminDashboardReport: () => exportAdminDashboardReport,
  getAdminDashboardKpis: () => getAdminDashboardKpis,
  getAdminRecentBookings: () => getAdminRecentBookings,
  getAdminUnreadInquiries: () => getAdminUnreadInquiries
});
module.exports = __toCommonJS(AdminDashboard_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getAdminDashboardKpis = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const revenueAggr = await import_prisma.default.booking.aggregate({
      _sum: {
        totalPrice: true
      },
      where: {
        status: "COMPLETED"
      }
    });
    const activeRentalsCount = await import_prisma.default.booking.count({
      where: { status: "ACTIVE" }
    });
    const totalBookingsCount = await import_prisma.default.booking.count();
    const carsGroup = await import_prisma.default.car.groupBy({
      by: ["status"],
      _count: true
    });
    const totalCars = carsGroup.reduce((acc, curr) => acc + curr._count, 0);
    const availableCars = carsGroup.find((c) => c.status === "AVAILABLE")?._count || 0;
    const maintenanceCars = carsGroup.find((c) => c.status === "MAINTENANCE")?._count || 0;
    const totalCustomersCount = await import_prisma.default.member.count({
      where: { role: "CUSTOMER" }
    });
    return {
      kpis: {
        kpi_total_revenue: revenueAggr._sum.totalPrice?.toNumber() || 0,
        kpi_active_rentals: activeRentalsCount,
        kpi_total_bookings: totalBookingsCount,
        kpi_total_cars: totalCars,
        kpi_available_cars: availableCars,
        kpi_maintenance_cars: maintenanceCars,
        kpi_total_customers: totalCustomersCount
      }
    };
  })
);
var getAdminRecentBookings = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const take = input.limit || 10;
    const bookings = await import_prisma.default.booking.findMany({
      take,
      orderBy: {
        createdAt: "desc"
      },
      select: {
        id: true,
        bookingCode: true,
        pickupDate: true,
        returnDate: true,
        status: true,
        totalPrice: true,
        member: {
          select: {
            name: true,
            account: true
          }
        },
        car: {
          select: {
            modelName: true
          }
        }
      }
    });
    const mappedList = bookings.map((b) => ({
      booking_id: b.id,
      booking_bookingCode: b.bookingCode,
      member_name: b.member.name,
      member_account: b.member.account,
      car_modelName: b.car.modelName,
      booking_pickupDate: b.pickupDate.toISOString(),
      booking_returnDate: b.returnDate.toISOString(),
      booking_status: b.status,
      booking_totalPrice: b.totalPrice.toNumber()
    }));
    return {
      list: mappedList
    };
  })
);
var getAdminUnreadInquiries = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const take = input.limit || 5;
    const [inquiries, totalUnread] = await Promise.all([
      import_prisma.default.contactinquiry.findMany({
        where: {
          status: "UNREAD"
        },
        take,
        orderBy: {
          createdAt: "desc"
        },
        select: {
          id: true,
          name: true,
          subject: true,
          createdAt: true
        }
      }),
      import_prisma.default.contactinquiry.count({
        where: {
          status: "UNREAD"
        }
      })
    ]);
    const mappedList = inquiries.map((i) => ({
      inquiry_id: i.id,
      inquiry_name: i.name,
      inquiry_subject: i.subject,
      inquiry_createdAt: i.createdAt.toISOString()
    }));
    return {
      list: mappedList,
      total_unread: totalUnread
    };
  })
);
var exportAdminDashboardReport = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const kpisResult = await getAdminDashboardKpis();
    const bookingsResult = await getAdminRecentBookings({ limit: 50 });
    return {
      kpis: kpisResult.kpis,
      recent_bookings: bookingsResult.list,
      generated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  exportAdminDashboardReport,
  getAdminDashboardKpis,
  getAdminRecentBookings,
  getAdminUnreadInquiries
});
