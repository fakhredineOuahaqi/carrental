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

// src/frontend/actions/CustomerLogin.ts
var CustomerLogin_exports = {};
__export(CustomerLogin_exports, {
  loginCustomer: () => loginCustomer
});
module.exports = __toCommonJS(CustomerLogin_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var loginCustomer = (0, import_action_utils.withResult)(
  async (input) => {
    const user = await import_prisma.default.member.findFirst({
      where: {
        OR: [
          { email: input.identifier },
          { account: input.identifier }
        ]
      }
    });
    if (!user) {
      throw new Error("Invalid account or password.");
    }
    if (user.role !== "CUSTOMER") {
      throw new Error("Invalid account or password.");
    }
    if (user.status !== "ACTIVE") {
      throw new Error("This account has been disabled. Please contact support.");
    }
    const hashedAttempt = (0, import_action_utils.hashPassword)(input.password);
    if (hashedAttempt !== user.password) {
      throw new Error("Invalid account or password.");
    }
    const token = await (0, import_action_utils.signToken)(user.id, user.role);
    return {
      token,
      user: {
        member_id: user.id,
        member_account: user.account,
        member_email: user.email,
        member_name: user.name,
        member_role: user.role
      }
    };
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  loginCustomer
});
