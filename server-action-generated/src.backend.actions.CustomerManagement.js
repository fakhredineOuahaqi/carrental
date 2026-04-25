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

// src/backend/actions/CustomerManagement.ts
var CustomerManagement_exports = {};
__export(CustomerManagement_exports, {
  deleteCustomer: () => deleteCustomer,
  getCustomerDetail: () => getCustomerDetail,
  getCustomerList: () => getCustomerList
});
module.exports = __toCommonJS(CustomerManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getCustomerList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page && input.page > 0 ? input.page : 1;
    const take = input.pageSize && input.pageSize > 0 ? input.pageSize : 20;
    const skip = (page - 1) * take;
    const whereClause = {
      role: "CUSTOMER"
      // 仅查询客户角色的成员
    };
    if (input.keyword && input.keyword.trim() !== "") {
      const kw = input.keyword.trim();
      whereClause.OR = [
        { account: { contains: kw } },
        { name: { contains: kw } },
        { email: { contains: kw } }
      ];
    }
    if (input.status) {
      whereClause.status = input.status;
    }
    const [total, members] = await Promise.all([
      import_prisma.default.member.count({ where: whereClause }),
      import_prisma.default.member.findMany({
        where: whereClause,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: {
          _count: {
            select: { bookings: true }
          }
        }
      })
    ]);
    const list = members.map((member) => ({
      member_id: member.id,
      member_account: member.account,
      member_name: member.name,
      member_email: member.email,
      member_phone: member.phone,
      member_avatarUrl: member.avatarUrl,
      member_status: member.status,
      member_createdAt: member.createdAt.toISOString(),
      member_totalBookings: member._count.bookings
    }));
    return {
      list,
      total
    };
  })
);
var getCustomerDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const member = await import_prisma.default.member.findUnique({
      where: { id: input.member_id },
      include: {
        bookings: {
          orderBy: { createdAt: "desc" },
          include: {
            car: {
              select: { modelName: true }
            }
          }
        }
      }
    });
    if (!member || member.role !== "CUSTOMER") {
      throw new Error("Customer not found");
    }
    const customer = {
      member_id: member.id,
      member_account: member.account,
      member_name: member.name,
      member_email: member.email,
      member_phone: member.phone,
      member_avatarUrl: member.avatarUrl,
      member_status: member.status,
      member_createdAt: member.createdAt.toISOString(),
      bookings: member.bookings.map((booking) => ({
        booking_id: booking.id,
        booking_code: booking.bookingCode,
        car_modelName: booking.car.modelName,
        booking_pickupDate: booking.pickupDate.toISOString(),
        booking_returnDate: booking.returnDate.toISOString(),
        booking_totalPrice: booking.totalPrice.toNumber(),
        booking_status: booking.status
      }))
    };
    return { customer };
  })
);
var deleteCustomer = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const member = await import_prisma.default.member.findUnique({
      where: { id: input.member_id }
    });
    if (!member) {
      throw new Error("Customer not found");
    }
    const activeBookingsCount = await import_prisma.default.booking.count({
      where: {
        memberId: input.member_id,
        status: "ACTIVE"
      }
    });
    if (activeBookingsCount > 0) {
      throw new Error("Deletion failed: This customer has active bookings.");
    }
    await import_prisma.default.$transaction([
      import_prisma.default.booking.deleteMany({
        where: { memberId: input.member_id }
      }),
      import_prisma.default.member.delete({
        where: { id: input.member_id }
      })
    ]);
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  deleteCustomer,
  getCustomerDetail,
  getCustomerList
});
