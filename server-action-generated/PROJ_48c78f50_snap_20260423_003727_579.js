// PROJ_48c78f50_snap_20260423_003727_579.js (generated)
const express = require('express');
const common = require('./_common');
const { UnauthorizedError, ForbiddenError, runWithAuth: baseRunWithAuth } = common.BaseActionFun;
const serializer = common.serializer;

const router = express.Router();
const actions = new Map();

// Dynamic require for each action
const registry = {
  'src.backend.actions.AdminDashboard': require('./src.backend.actions.AdminDashboard'),
  'src.backend.actions.AdminLogin': require('./src.backend.actions.AdminLogin'),
  'src.backend.actions.AdminProfile': require('./src.backend.actions.AdminProfile'),
  'src.backend.actions.AdminRegister': require('./src.backend.actions.AdminRegister'),
  'src.backend.actions.BlogArticleManagement': require('./src.backend.actions.BlogArticleManagement'),
  'src.backend.actions.BookingDetail': require('./src.backend.actions.BookingDetail'),
  'src.backend.actions.BookingManagement': require('./src.backend.actions.BookingManagement'),
  'src.backend.actions.CarCategoryManagement': require('./src.backend.actions.CarCategoryManagement'),
  'src.backend.actions.CarManagement': require('./src.backend.actions.CarManagement'),
  'src.backend.actions.ContactInquiryManagement': require('./src.backend.actions.ContactInquiryManagement'),
  'src.backend.actions.CustomerManagement': require('./src.backend.actions.CustomerManagement'),
  'src.backend.actions.FaqManagement': require('./src.backend.actions.FaqManagement'),
  'src.backend.actions.LocationManagement': require('./src.backend.actions.LocationManagement'),
  'src.backend.actions.ServiceManagement': require('./src.backend.actions.ServiceManagement'),
  'src.backend.actions.TestimonialManagement': require('./src.backend.actions.TestimonialManagement'),
  'src.frontend.actions.About': require('./src.frontend.actions.About'),
  'src.frontend.actions.Blog': require('./src.frontend.actions.Blog'),
  'src.frontend.actions.BlogDetail': require('./src.frontend.actions.BlogDetail'),
  'src.frontend.actions.Contact': require('./src.frontend.actions.Contact'),
  'src.frontend.actions.CustomerBookingDetail': require('./src.frontend.actions.CustomerBookingDetail'),
  'src.frontend.actions.CustomerBookings': require('./src.frontend.actions.CustomerBookings'),
  'src.frontend.actions.CustomerDashboard': require('./src.frontend.actions.CustomerDashboard'),
  'src.frontend.actions.CustomerLogin': require('./src.frontend.actions.CustomerLogin'),
  'src.frontend.actions.CustomerProfile': require('./src.frontend.actions.CustomerProfile'),
  'src.frontend.actions.CustomerRegister': require('./src.frontend.actions.CustomerRegister'),
  'src.frontend.actions.Faq': require('./src.frontend.actions.Faq'),
  'src.frontend.actions.Fleet': require('./src.frontend.actions.Fleet'),
  'src.frontend.actions.FleetDetail': require('./src.frontend.actions.FleetDetail'),
  'src.frontend.actions.Home': require('./src.frontend.actions.Home'),
  'src.frontend.actions.Locations': require('./src.frontend.actions.Locations'),
  'src.frontend.actions.Services': require('./src.frontend.actions.Services'),
};

// Register actions
for (const [moduleName, mod] of Object.entries(registry)) {
  for (const [fnName, fn] of Object.entries(mod)) {
    if (typeof fn === 'function') {
      actions.set(`${moduleName}.${fnName}`, fn);
    }
  }
}

// Auth module selection
// 注意：app/(backend)/ 目录下的 action 生成的 actionName 格式为 "app.backend.xxx"，
// 必须优先匹配 .backend.，否则会被 startsWith('app.') 错误路由到 appAuth
function getAuthModule(actionName) {
  if (actionName.includes('.frontend.') || actionName.startsWith('frontend.')) return common.frontendAuth;
  if (actionName.includes('.backend.') || actionName.startsWith('backend.')) return common.backendAuth;
  if (actionName.includes('.app.') || actionName.startsWith('app.')) return common.appAuth;
  return common.backendAuth;
}

// RPC route (preserving existing bundled-entry.ts logic)
router.post('/', async (req, res) => {
  try {
    const { actionName, args } = req.body;
    const fn = actions.get(actionName);
    if (!fn) {
      res.status(404).json({ error: 'Not found' });
      return;
    }

    const authModule = getAuthModule(actionName);
    const { parseToken } = authModule;
    const runWithAuth = authModule.runWithAuth || baseRunWithAuth;

    const token = req.headers.authorization?.replace('Bearer ', '');
    const authContext = token ? await parseToken(token) : null;

    const result = await runWithAuth(authContext, async () => {
      return fn(...(serializer.deserialize(args)));
    });

    if (authContext && authContext.role) {
      const roleValue = Array.isArray(authContext.role)
        ? JSON.stringify(authContext.role)
        : String(authContext.role);
      res.setHeader('X-Auth-Role', roleValue);
    }

    res.json(serializer.serialize(result));
  } catch (e) {
    if (e instanceof UnauthorizedError || e.name === 'UnauthorizedError') {
      res.status(401).json({ error: e.message || '请登录' });
      return;
    }
    if (e instanceof ForbiddenError || e.name === 'ForbiddenError') {
      res.status(403).json({ error: e.message || '权限不足' });
      return;
    }
    console.error('RPC Error:', e);
    res.status(500).json({ error: e?.message ?? 'Unknown error' });
  }
});

const PROJECT_ID = 'PROJ_48c78f50_snap_20260423_003727_579';
module.exports = { path: `/rpc/${PROJECT_ID}`, router };
