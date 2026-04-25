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

// src/frontend/actions/CustomerProfile.ts
var CustomerProfile_exports = {};
__export(CustomerProfile_exports, {
  getCustomerProfile: () => getCustomerProfile,
  updateCustomerPassword: () => updateCustomerPassword,
  updateCustomerProfile: () => updateCustomerProfile
});
module.exports = __toCommonJS(CustomerProfile_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getCustomerProfile = (0, import_action_utils.requireRole)([import_action_utils.UserRole.CUSTOMER])(
  (0, import_action_utils.withResult)(async () => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const user = await import_prisma.default.member.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true
      }
    });
    if (!user) {
      throw new Error("User profile not found.");
    }
    return {
      member_id: user.id,
      member_name: user.name,
      member_email: user.email,
      member_phone: user.phone
    };
  })
);
var updateCustomerProfile = (0, import_action_utils.requireRole)([import_action_utils.UserRole.CUSTOMER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.member_email || input.member_email.trim() === "") {
      throw new Error("Primary email address is required.");
    }
    const existingEmailUser = await import_prisma.default.member.findFirst({
      where: {
        email: input.member_email.trim(),
        id: { not: userId }
      }
    });
    if (existingEmailUser) {
      throw new Error("This email address is already registered to another account.");
    }
    const updatedUser = await import_prisma.default.member.update({
      where: { id: userId },
      data: {
        name: input.member_name.trim() || null,
        email: input.member_email.trim(),
        phone: input.member_phone.trim() || null
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true
      }
    });
    return {
      member_id: updatedUser.id,
      member_name: updatedUser.name,
      member_email: updatedUser.email,
      member_phone: updatedUser.phone
    };
  })
);
var updateCustomerPassword = (0, import_action_utils.requireRole)([import_action_utils.UserRole.CUSTOMER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.current_password || !input.new_password || !input.confirm_password) {
      throw new Error("All password fields are required.");
    }
    if (input.new_password !== input.confirm_password) {
      throw new Error("New password and confirmation do not match.");
    }
    const user = await import_prisma.default.member.findUnique({
      where: { id: userId },
      select: { password: true }
    });
    if (!user) {
      throw new Error("User account not found.");
    }
    const hashedCurrentPassword = (0, import_action_utils.hashPassword)(input.current_password);
    if (hashedCurrentPassword !== user.password) {
      throw new Error("Authentication failed: Incorrect current password.");
    }
    await import_prisma.default.member.update({
      where: { id: userId },
      data: {
        password: (0, import_action_utils.hashPassword)(input.new_password)
      }
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getCustomerProfile,
  updateCustomerPassword,
  updateCustomerProfile
});
