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

// src/frontend/actions/Home.ts
var Home_exports = {};
__export(Home_exports, {
  getBlogArticles: () => getBlogArticles,
  getCarCategories: () => getCarCategories,
  getFeaturedCars: () => getFeaturedCars,
  getLocations: () => getLocations,
  getServices: () => getServices,
  getTestimonials: () => getTestimonials,
  getTrustMetrics: () => getTrustMetrics
});
module.exports = __toCommonJS(Home_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getTrustMetrics = (0, import_action_utils.withResult)(
  async () => {
    const clientsCount = await import_prisma.default.member.count({
      where: { role: "CUSTOMER" }
    });
    const premiumCarsCount = await import_prisma.default.car.count({
      where: { status: "AVAILABLE" }
    });
    const pickupPointsCount = await import_prisma.default.location.count({
      where: { status: "ACTIVE" }
    });
    return {
      metrics: {
        metrics_clients: clientsCount,
        metrics_cars: premiumCarsCount,
        metrics_locations: pickupPointsCount
      }
    };
  }
);
var getLocations = (0, import_action_utils.withResult)(
  async () => {
    const locationsData = await import_prisma.default.location.findMany({
      where: { status: "ACTIVE" },
      orderBy: [
        { displayOrder: "asc" },
        { createdAt: "asc" }
      ]
    });
    return {
      locations: locationsData.map((loc) => ({
        location_id: loc.id,
        location_name: loc.name,
        location_cityName: loc.cityName,
        location_imageUrl: loc.imageUrl,
        location_isAirport: loc.isAirport,
        location_airportCode: loc.airportCode
      }))
    };
  }
);
var getServices = (0, import_action_utils.withResult)(
  async () => {
    const servicesData = await import_prisma.default.service.findMany({
      where: { status: "ACTIVE" },
      orderBy: [
        { displayOrder: "asc" },
        { createdAt: "asc" }
      ],
      take: 6
    });
    return {
      services: servicesData.map((svc) => ({
        service_id: svc.id,
        service_title: svc.title,
        service_description: svc.description,
        service_iconUrl: svc.iconUrl,
        service_benefits: svc.benefitsJson || null
      }))
    };
  }
);
var getCarCategories = (0, import_action_utils.withResult)(
  async () => {
    const categoriesData = await import_prisma.default.carcategory.findMany({
      orderBy: [
        { displayOrder: "asc" },
        { createdAt: "asc" }
      ]
    });
    return {
      categories: categoriesData.map((cat) => ({
        category_id: cat.id,
        category_name: cat.name,
        category_slug: cat.slug
      }))
    };
  }
);
var getFeaturedCars = (0, import_action_utils.withResult)(
  async () => {
    const carsData = await import_prisma.default.car.findMany({
      where: {
        featured: true,
        status: "AVAILABLE"
      },
      include: {
        category: true
      },
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "asc" }
      ],
      take: 6
      // Reasonable default for a featured section
    });
    return {
      cars: carsData.map((car) => ({
        car_id: car.id,
        car_slug: car.slug,
        car_modelName: car.modelName,
        car_primaryImageUrl: car.primaryImageUrl,
        car_categoryId: car.categoryId,
        category_name: car.category.name,
        car_transmission: car.transmission,
        car_fuelType: car.fuelType,
        car_seats: car.seats,
        car_dailyRate: car.dailyRate.toNumber()
      }))
    };
  }
);
var getTestimonials = (0, import_action_utils.withResult)(
  async () => {
    const testimonialsData = await import_prisma.default.testimonial.findMany({
      where: { status: "ACTIVE" },
      orderBy: [
        { displayOrder: "asc" },
        { createdAt: "asc" }
      ]
    });
    return {
      testimonials: testimonialsData.map((t) => ({
        testimonial_id: t.id,
        testimonial_customerName: t.customerName,
        testimonial_photoUrl: t.photoUrl,
        testimonial_travelerType: t.travelerType,
        testimonial_rating: t.rating,
        testimonial_quote: t.quote
      }))
    };
  }
);
var getBlogArticles = (0, import_action_utils.withResult)(
  async () => {
    const articlesData = await import_prisma.default.article.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishDate: "desc" },
      take: 3
    });
    return {
      articles: articlesData.map((art) => ({
        article_id: art.id,
        article_title: art.title,
        article_slug: art.slug,
        article_featuredImageUrl: art.featuredImageUrl,
        article_category: art.category,
        article_excerpt: art.excerpt,
        article_estimatedReadTime: art.estimatedReadTime,
        article_publishDate: art.publishDate ? art.publishDate.toISOString() : null
      }))
    };
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getBlogArticles,
  getCarCategories,
  getFeaturedCars,
  getLocations,
  getServices,
  getTestimonials,
  getTrustMetrics
});
