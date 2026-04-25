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

// src/frontend/actions/CustomerRegister.ts
var CustomerRegister_exports = {};
__export(CustomerRegister_exports, {
  registerCustomer: () => registerCustomer,
  submitDraftBooking: () => submitDraftBooking
});
module.exports = __toCommonJS(CustomerRegister_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var registerCustomer = (0, import_action_utils.withResult)(
  async (input) => {
    const existingAccount = await import_prisma.default.member.findUnique({
      where: { account: input.register_account }
    });
    if (existingAccount) {
      throw new Error("This account username is already taken. Please choose another one.");
    }
    const existingEmail = await import_prisma.default.member.findUnique({
      where: { email: input.register_email }
    });
    if (existingEmail) {
      throw new Error("This email address is already registered. Please log in instead.");
    }
    const hashedPassword = (0, import_action_utils.hashPassword)(input.register_password);
    const newMember = await import_prisma.default.member.create({
      data: {
        account: input.register_account,
        email: input.register_email,
        password: hashedPassword,
        role: "CUSTOMER",
        status: "ACTIVE"
      }
    });
    const token = await (0, import_action_utils.signToken)(newMember.id, newMember.role);
    return {
      token,
      member_id: newMember.id,
      member_account: newMember.account
    };
  }
);
var submitDraftBooking = (0, import_action_utils.requireRole)([import_action_utils.UserRole.CUSTOMER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const member = await import_prisma.default.member.findUnique({
      where: { id: userId }
    });
    if (!member) {
      throw new Error("User profile could not be verified.");
    }
    const car = await import_prisma.default.car.findUnique({
      where: { id: input.booking_carId }
    });
    if (!car || car.status !== "AVAILABLE") {
      throw new Error("The selected vehicle is currently unavailable for booking.");
    }
    const pickupLocation = await import_prisma.default.location.findUnique({
      where: { id: input.booking_pickupLocationId }
    });
    if (!pickupLocation || pickupLocation.status !== "ACTIVE") {
      throw new Error("The selected pick-up location is currently unavailable.");
    }
    const dropoffLocation = await import_prisma.default.location.findUnique({
      where: { id: input.booking_dropoffLocationId }
    });
    if (!dropoffLocation || dropoffLocation.status !== "ACTIVE") {
      throw new Error("The selected drop-off location is currently unavailable.");
    }
    const pickupDate = new Date(input.booking_pickupDate);
    const returnDate = new Date(input.booking_returnDate);
    if (isNaN(pickupDate.getTime()) || isNaN(returnDate.getTime())) {
      throw new Error("Invalid travel dates provided.");
    }
    if (returnDate <= pickupDate) {
      throw new Error("Return date must be strictly after your pick-up date.");
    }
    const msInDay = 1e3 * 60 * 60 * 24;
    let totalDays = Math.ceil((returnDate.getTime() - pickupDate.getTime()) / msInDay);
    if (totalDays < 1) totalDays = 1;
    const isOneWay = pickupLocation.id !== dropoffLocation.id;
    const dailyRate = car.dailyRate.toNumber();
    const weeklyRate = car.weeklyRate ? car.weeklyRate.toNumber() : null;
    const monthlyRate = car.monthlyRate ? car.monthlyRate.toNumber() : null;
    let rateType = "DAILY";
    let rateAmount = dailyRate;
    let totalPrice = 0;
    if (totalDays >= 30 && monthlyRate !== null) {
      rateType = "MONTHLY";
      rateAmount = monthlyRate;
      totalPrice = monthlyRate * Math.floor(totalDays / 30) + dailyRate * (totalDays % 30);
    } else if (totalDays >= 7 && weeklyRate !== null) {
      rateType = "WEEKLY";
      rateAmount = weeklyRate;
      totalPrice = weeklyRate * Math.floor(totalDays / 7) + dailyRate * (totalDays % 7);
    } else {
      rateType = "DAILY";
      rateAmount = dailyRate;
      totalPrice = dailyRate * totalDays;
    }
    const dateStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, "");
    let bookingCode = "";
    let isUnique = false;
    let maxAttempts = 5;
    while (!isUnique && maxAttempts > 0) {
      const randomChars = Math.random().toString(36).substring(2, 6).toUpperCase();
      bookingCode = `BK${dateStr}${randomChars}`;
      const existing = await import_prisma.default.booking.findUnique({ where: { bookingCode } });
      if (!existing) isUnique = true;
      maxAttempts--;
    }
    if (!isUnique) {
      throw new Error("Unable to generate unique booking system code. Please retry.");
    }
    const booking = await import_prisma.default.booking.create({
      data: {
        bookingCode,
        memberId: userId,
        carId: car.id,
        pickupLocationId: pickupLocation.id,
        dropoffLocationId: dropoffLocation.id,
        pickupDate,
        returnDate,
        totalDays,
        oneWay: isOneWay,
        rateType,
        rateAmount,
        totalPrice,
        depositAmount: car.depositAmount.toNumber(),
        // Safe numeric write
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
  registerCustomer,
  submitDraftBooking
});
