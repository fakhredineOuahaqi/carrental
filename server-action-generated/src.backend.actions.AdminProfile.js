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

// src/backend/actions/AdminProfile.ts
var AdminProfile_exports = {};
__export(AdminProfile_exports, {
  getAdminProfile: () => getAdminProfile,
  updateAdminPassword: () => updateAdminPassword,
  updateAdminProfile: () => updateAdminProfile
});
module.exports = __toCommonJS(AdminProfile_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getAdminProfile = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const admin = await import_prisma.default.member.findUnique({
      where: { id: userId },
      select: {
        id: true,
        account: true,
        email: true,
        name: true,
        avatarUrl: true,
        createdAt: true
      }
    });
    if (!admin) {
      throw new Error("Admin profile not found");
    }
    return {
      profile: {
        member_id: admin.id,
        member_account: admin.account,
        member_email: admin.email,
        member_name: admin.name,
        member_avatarUrl: admin.avatarUrl,
        member_createdAt: admin.createdAt.toISOString()
      }
    };
  })
);
var updateAdminProfile = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const existingEmailUser = await import_prisma.default.member.findUnique({
      where: { email: input.member_email },
      select: { id: true }
    });
    if (existingEmailUser && existingEmailUser.id !== userId) {
      throw new Error("This email address is already in use by another account.");
    }
    await import_prisma.default.member.update({
      where: { id: userId },
      data: {
        email: input.member_email,
        name: input.member_name,
        avatarUrl: input.member_avatarUrl
      }
    });
    return { success: true };
  })
);
var updateAdminPassword = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const admin = await import_prisma.default.member.findUnique({
      where: { id: userId },
      select: { password: true }
    });
    if (!admin) {
      throw new Error("Admin profile not found");
    }
    const hashedCurrentPassword = (0, import_action_utils.hashPassword)(input.current_password_plain);
    if (admin.password !== hashedCurrentPassword) {
      throw new Error("The current password you entered is incorrect.");
    }
    const hashedNewPassword = (0, import_action_utils.hashPassword)(input.new_password_plain);
    await import_prisma.default.member.update({
      where: { id: userId },
      data: { password: hashedNewPassword }
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getAdminProfile,
  updateAdminPassword,
  updateAdminProfile
});
