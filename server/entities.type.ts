export type memberrole = 'CUSTOMER' | 'ADMIN';

export type memberstatus = 'ACTIVE' | 'DISABLED';

export type carstatus = 'AVAILABLE' | 'UNAVAILABLE' | 'MAINTENANCE';

export type transmissiontype = 'MANUAL' | 'AUTOMATIC';

export type fueltype = 'PETROL' | 'DIESEL' | 'HYBRID' | 'ELECTRIC';

export type bookingstatus = 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';

export type bookingratetype = 'DAILY' | 'WEEKLY' | 'MONTHLY';

export type locationstatus = 'ACTIVE' | 'INACTIVE';

export type servicestatus = 'ACTIVE' | 'INACTIVE';

export type faqstatus = 'ACTIVE' | 'INACTIVE';

export type faqcategory = 'BOOKING' | 'DOCUMENTS' | 'PAYMENT' | 'INSURANCE' | 'AIRPORT_PICKUP';

export type testimonialstatus = 'ACTIVE' | 'INACTIVE';

export type articlestatus = 'DRAFT' | 'PUBLISHED';

export type articlecategory = 'DRIVING_GUIDE' | 'AIRPORT_RENTAL' | 'ROAD_TRIP' | 'TRAVEL_TIPS' | 'BUSINESS_TRAVEL';

export type inquirystatus = 'UNREAD' | 'READ';

export type member_uniqueKey = {
  id: string; // Unique Key
};

export type member_without_PKs = {
  account: string;
  password: string;
  email: string;
  name?: string | null;
  phone?: string | null;
  avatarUrl?: string | null;
  role: memberrole;
  status: memberstatus;
  createdAt: Date;
  updatedAt: Date;
};

export type member = member_uniqueKey & member_without_PKs;



export type carcategory_uniqueKey = {
  id: string; // Unique Key
};

export type carcategory_without_PKs = {
  name: string;
  slug: string;
  description?: string | null;
  imageUrl?: string | null;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
};

export type carcategory = carcategory_uniqueKey & carcategory_without_PKs;



export type car_uniqueKey = {
  id: string; // Unique Key
};

export type car_without_PKs = {
  categoryId: string; // Foreign Key to carcategory.id
  modelName: string;
  slug: string;
  shortDescription?: string | null;
  description?: string | null;
  primaryImageUrl: string;
  year?: number | null; // 单位：年
  color?: string | null;
  engine?: string | null;
  transmission: transmissiontype;
  fuelType: fueltype;
  seats: number; // 单位：个
  doors: number; // 单位：个
  luggage: number; // 单位：件
  dailyRate: number; // 单位：欧元
  weeklyRate?: number | null; // 单位：欧元
  monthlyRate?: number | null; // 单位：欧元
  depositAmount: number; // 单位：欧元
  minimumAge: number; // 单位：岁
  mileagePolicyText?: string | null;
  fuelPolicyText?: string | null;
  insuranceNote?: string | null;
  driverLicenseRequirement?: string | null;
  amenitiesJson?: any | null; // 车辆配置列表，格式：{"items":["AC","GPS","Bluetooth","USB","Cruise Control","Child Seat Available"]}
  featured: boolean;
  sortOrder: number;
  status: carstatus;
  createdAt: Date;
  updatedAt: Date;
};

export type car = car_uniqueKey & car_without_PKs;



export type carimage_uniqueKey = {
  id: string; // Unique Key
};

export type carimage_without_PKs = {
  carId: string; // Foreign Key to car.id
  imageUrl: string;
  altText?: string | null;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
};

export type carimage = carimage_uniqueKey & carimage_without_PKs;



export type location_uniqueKey = {
  id: string; // Unique Key
};

export type location_without_PKs = {
  name: string;
  slug: string;
  cityName: string;
  description?: string | null;
  shortNote?: string | null;
  imageUrl?: string | null;
  isAirport: boolean;
  airportName?: string | null;
  airportCode?: string | null;
  address?: string | null;
  displayOrder: number;
  status: locationstatus;
  createdAt: Date;
  updatedAt: Date;
};

export type location = location_uniqueKey & location_without_PKs;



export type booking_uniqueKey = {
  id: string; // Unique Key
};

export type booking_without_PKs = {
  bookingCode: string;
  memberId: string; // Foreign Key to member.id
  carId: string; // Foreign Key to car.id
  pickupLocationId: string; // Foreign Key to location.id
  dropoffLocationId: string; // Foreign Key to location.id
  pickupDate: Date;
  returnDate: Date;
  totalDays: number; // 单位：天
  oneWay: boolean;
  rateType: bookingratetype;
  rateAmount: number; // 单位：欧元
  totalPrice: number; // 单位：欧元
  depositAmount: number; // 单位：欧元
  customerNameSnapshot: string;
  customerEmailSnapshot: string;
  customerPhoneSnapshot?: string | null;
  customerMessage?: string | null;
  adminNotes?: string | null;
  status: bookingstatus;
  createdAt: Date;
  updatedAt: Date;
};

export type booking = booking_uniqueKey & booking_without_PKs;



export type service_uniqueKey = {
  id: string; // Unique Key
};

export type service_without_PKs = {
  title: string;
  slug: string;
  description: string;
  iconUrl?: string | null;
  imageUrl?: string | null;
  benefitsJson?: any | null; // 服务优势列表，格式：{"items":["Flexible booking","Premium support","Local Morocco coverage"]}
  displayOrder: number;
  status: servicestatus;
  createdAt: Date;
  updatedAt: Date;
};

export type service = service_uniqueKey & service_without_PKs;



export type faq_uniqueKey = {
  id: string; // Unique Key
};

export type faq_without_PKs = {
  question: string;
  answer: string;
  category: faqcategory;
  displayOrder: number;
  status: faqstatus;
  createdAt: Date;
  updatedAt: Date;
};

export type faq = faq_uniqueKey & faq_without_PKs;



export type testimonial_uniqueKey = {
  id: string; // Unique Key
};

export type testimonial_without_PKs = {
  customerName: string;
  photoUrl?: string | null;
  travelerType: string;
  rating: number; // 单位：分（1-5分）
  quote: string;
  displayOrder: number;
  status: testimonialstatus;
  createdAt: Date;
  updatedAt: Date;
};

export type testimonial = testimonial_uniqueKey & testimonial_without_PKs;



export type article_uniqueKey = {
  id: string; // Unique Key
};

export type article_without_PKs = {
  title: string;
  slug: string;
  featuredImageUrl: string;
  category: articlecategory;
  excerpt: string;
  contentJson: any; // 文章富文本内容，格式：{"blocks":[{"type":"heading","level":2,"text":"..."},{"type":"paragraph","text":"..."},{"type":"list","style":"bullet","items":["..."]}]}
  tagsJson?: any | null; // 文章标签列表，格式：{"items":["driving in morocco","airport rental","road trip"]}
  estimatedReadTime: number; // 单位：分钟
  publishDate?: Date | null;
  status: articlestatus;
  createdAt: Date;
  updatedAt: Date;
};

export type article = article_uniqueKey & article_without_PKs;



export type contactinquiry_uniqueKey = {
  id: string; // Unique Key
};

export type contactinquiry_without_PKs = {
  name: string;
  email: string;
  phone?: string | null;
  subject: string;
  message: string;
  status: inquirystatus;
  createdAt: Date;
  updatedAt: Date;
};

export type contactinquiry = contactinquiry_uniqueKey & contactinquiry_without_PKs;




export type StringFilter = {
  contains?: string;
  startsWith?: string;
  endsWith?: string;
  equals?: string;
  in?: string[];
  notIn?: string[];
  not?: string | StringFilter;
};

export type NumberFilter = {
  equals?: number;
  in?: number[];
  notIn?: number[];
  not?: number | NumberFilter;
  lt?: number;
  lte?: number;
  gt?: number;
  gte?: number;
};

export type DateFilter = {
  equals?: Date;
  in?: Date[];
  notIn?: Date[];
  not?: Date | DateFilter;
  lt?: Date;
  lte?: Date;
  gt?: Date;
  gte?: Date;
};

export type memberroleFilter = {
  equals?: memberrole;
  in?: memberrole[];
  notIn?: memberrole[];
  not?: memberrole | memberroleFilter;
};

export type memberstatusFilter = {
  equals?: memberstatus;
  in?: memberstatus[];
  notIn?: memberstatus[];
  not?: memberstatus | memberstatusFilter;
};

export type carstatusFilter = {
  equals?: carstatus;
  in?: carstatus[];
  notIn?: carstatus[];
  not?: carstatus | carstatusFilter;
};

export type transmissiontypeFilter = {
  equals?: transmissiontype;
  in?: transmissiontype[];
  notIn?: transmissiontype[];
  not?: transmissiontype | transmissiontypeFilter;
};

export type fueltypeFilter = {
  equals?: fueltype;
  in?: fueltype[];
  notIn?: fueltype[];
  not?: fueltype | fueltypeFilter;
};

export type bookingstatusFilter = {
  equals?: bookingstatus;
  in?: bookingstatus[];
  notIn?: bookingstatus[];
  not?: bookingstatus | bookingstatusFilter;
};

export type bookingratetypeFilter = {
  equals?: bookingratetype;
  in?: bookingratetype[];
  notIn?: bookingratetype[];
  not?: bookingratetype | bookingratetypeFilter;
};

export type locationstatusFilter = {
  equals?: locationstatus;
  in?: locationstatus[];
  notIn?: locationstatus[];
  not?: locationstatus | locationstatusFilter;
};

export type servicestatusFilter = {
  equals?: servicestatus;
  in?: servicestatus[];
  notIn?: servicestatus[];
  not?: servicestatus | servicestatusFilter;
};

export type faqstatusFilter = {
  equals?: faqstatus;
  in?: faqstatus[];
  notIn?: faqstatus[];
  not?: faqstatus | faqstatusFilter;
};

export type faqcategoryFilter = {
  equals?: faqcategory;
  in?: faqcategory[];
  notIn?: faqcategory[];
  not?: faqcategory | faqcategoryFilter;
};

export type testimonialstatusFilter = {
  equals?: testimonialstatus;
  in?: testimonialstatus[];
  notIn?: testimonialstatus[];
  not?: testimonialstatus | testimonialstatusFilter;
};

export type articlestatusFilter = {
  equals?: articlestatus;
  in?: articlestatus[];
  notIn?: articlestatus[];
  not?: articlestatus | articlestatusFilter;
};

export type articlecategoryFilter = {
  equals?: articlecategory;
  in?: articlecategory[];
  notIn?: articlecategory[];
  not?: articlecategory | articlecategoryFilter;
};

export type inquirystatusFilter = {
  equals?: inquirystatus;
  in?: inquirystatus[];
  notIn?: inquirystatus[];
  not?: inquirystatus | inquirystatusFilter;
};

export type filtered_member = {
  id?: string | StringFilter | null;
  account?: string | StringFilter | null;
  password?: string | StringFilter | null;
  email?: string | StringFilter | null;
  name?: string | StringFilter | null;
  phone?: string | StringFilter | null;
  avatarUrl?: string | StringFilter | null;
  role?: memberrole | memberroleFilter | null;
  status?: memberstatus | memberstatusFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_carcategory = {
  id?: string | StringFilter | null;
  name?: string | StringFilter | null;
  slug?: string | StringFilter | null;
  description?: string | StringFilter | null;
  imageUrl?: string | StringFilter | null;
  displayOrder?: number | NumberFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_car = {
  id?: string | StringFilter | null;
  categoryId?: string | StringFilter | null; // Foreign Key to carcategory.id
  modelName?: string | StringFilter | null;
  slug?: string | StringFilter | null;
  shortDescription?: string | StringFilter | null;
  description?: string | StringFilter | null;
  primaryImageUrl?: string | StringFilter | null;
  year?: number | NumberFilter | null; // 单位：年
  color?: string | StringFilter | null;
  engine?: string | StringFilter | null;
  transmission?: transmissiontype | transmissiontypeFilter | null;
  fuelType?: fueltype | fueltypeFilter | null;
  seats?: number | NumberFilter | null; // 单位：个
  doors?: number | NumberFilter | null; // 单位：个
  luggage?: number | NumberFilter | null; // 单位：件
  dailyRate?: number | NumberFilter | null; // 单位：欧元
  weeklyRate?: number | NumberFilter | null; // 单位：欧元
  monthlyRate?: number | NumberFilter | null; // 单位：欧元
  depositAmount?: number | NumberFilter | null; // 单位：欧元
  minimumAge?: number | NumberFilter | null; // 单位：岁
  mileagePolicyText?: string | StringFilter | null;
  fuelPolicyText?: string | StringFilter | null;
  insuranceNote?: string | StringFilter | null;
  driverLicenseRequirement?: string | StringFilter | null;
  amenitiesJson?: any | null; // 车辆配置列表，格式：{"items":["AC","GPS","Bluetooth","USB","Cruise Control","Child Seat Available"]}
  featured?: boolean | null;
  sortOrder?: number | NumberFilter | null;
  status?: carstatus | carstatusFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_carimage = {
  id?: string | StringFilter | null;
  carId?: string | StringFilter | null; // Foreign Key to car.id
  imageUrl?: string | StringFilter | null;
  altText?: string | StringFilter | null;
  sortOrder?: number | NumberFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_location = {
  id?: string | StringFilter | null;
  name?: string | StringFilter | null;
  slug?: string | StringFilter | null;
  cityName?: string | StringFilter | null;
  description?: string | StringFilter | null;
  shortNote?: string | StringFilter | null;
  imageUrl?: string | StringFilter | null;
  isAirport?: boolean | null;
  airportName?: string | StringFilter | null;
  airportCode?: string | StringFilter | null;
  address?: string | StringFilter | null;
  displayOrder?: number | NumberFilter | null;
  status?: locationstatus | locationstatusFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_booking = {
  id?: string | StringFilter | null;
  bookingCode?: string | StringFilter | null;
  memberId?: string | StringFilter | null; // Foreign Key to member.id
  carId?: string | StringFilter | null; // Foreign Key to car.id
  pickupLocationId?: string | StringFilter | null; // Foreign Key to location.id
  dropoffLocationId?: string | StringFilter | null; // Foreign Key to location.id
  pickupDate?: Date | DateFilter | null;
  returnDate?: Date | DateFilter | null;
  totalDays?: number | NumberFilter | null; // 单位：天
  oneWay?: boolean | null;
  rateType?: bookingratetype | bookingratetypeFilter | null;
  rateAmount?: number | NumberFilter | null; // 单位：欧元
  totalPrice?: number | NumberFilter | null; // 单位：欧元
  depositAmount?: number | NumberFilter | null; // 单位：欧元
  customerNameSnapshot?: string | StringFilter | null;
  customerEmailSnapshot?: string | StringFilter | null;
  customerPhoneSnapshot?: string | StringFilter | null;
  customerMessage?: string | StringFilter | null;
  adminNotes?: string | StringFilter | null;
  status?: bookingstatus | bookingstatusFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_service = {
  id?: string | StringFilter | null;
  title?: string | StringFilter | null;
  slug?: string | StringFilter | null;
  description?: string | StringFilter | null;
  iconUrl?: string | StringFilter | null;
  imageUrl?: string | StringFilter | null;
  benefitsJson?: any | null; // 服务优势列表，格式：{"items":["Flexible booking","Premium support","Local Morocco coverage"]}
  displayOrder?: number | NumberFilter | null;
  status?: servicestatus | servicestatusFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_faq = {
  id?: string | StringFilter | null;
  question?: string | StringFilter | null;
  answer?: string | StringFilter | null;
  category?: faqcategory | faqcategoryFilter | null;
  displayOrder?: number | NumberFilter | null;
  status?: faqstatus | faqstatusFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_testimonial = {
  id?: string | StringFilter | null;
  customerName?: string | StringFilter | null;
  photoUrl?: string | StringFilter | null;
  travelerType?: string | StringFilter | null;
  rating?: number | NumberFilter | null; // 单位：分（1-5分）
  quote?: string | StringFilter | null;
  displayOrder?: number | NumberFilter | null;
  status?: testimonialstatus | testimonialstatusFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_article = {
  id?: string | StringFilter | null;
  title?: string | StringFilter | null;
  slug?: string | StringFilter | null;
  featuredImageUrl?: string | StringFilter | null;
  category?: articlecategory | articlecategoryFilter | null;
  excerpt?: string | StringFilter | null;
  contentJson?: any | null; // 文章富文本内容，格式：{"blocks":[{"type":"heading","level":2,"text":"..."},{"type":"paragraph","text":"..."},{"type":"list","style":"bullet","items":["..."]}]}
  tagsJson?: any | null; // 文章标签列表，格式：{"items":["driving in morocco","airport rental","road trip"]}
  estimatedReadTime?: number | NumberFilter | null; // 单位：分钟
  publishDate?: Date | DateFilter | null;
  status?: articlestatus | articlestatusFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_contactinquiry = {
  id?: string | StringFilter | null;
  name?: string | StringFilter | null;
  email?: string | StringFilter | null;
  phone?: string | StringFilter | null;
  subject?: string | StringFilter | null;
  message?: string | StringFilter | null;
  status?: inquirystatus | inquirystatusFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type Entities = {
  member: {
    Create(data: member): Promise<member | null>;
    Get(args: member_uniqueKey): Promise<member | null>;
    GetAll(args?: filtered_member): Promise<member[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_member): Promise<member[]>;
    Count(args?: filtered_member): Promise<number>;
    Update(args: { where: member_uniqueKey; data: member_without_PKs }): Promise<member | null>;
    Delete(args: member_uniqueKey): Promise<member | null>;
  };
  carcategory: {
    Create(data: carcategory): Promise<carcategory | null>;
    Get(args: carcategory_uniqueKey): Promise<carcategory | null>;
    GetAll(args?: filtered_carcategory): Promise<carcategory[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_carcategory): Promise<carcategory[]>;
    Count(args?: filtered_carcategory): Promise<number>;
    Update(args: { where: carcategory_uniqueKey; data: carcategory_without_PKs }): Promise<carcategory | null>;
    Delete(args: carcategory_uniqueKey): Promise<carcategory | null>;
  };
  car: {
    Create(data: car): Promise<car | null>;
    Get(args: car_uniqueKey): Promise<car | null>;
    GetAll(args?: filtered_car): Promise<car[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_car): Promise<car[]>;
    Count(args?: filtered_car): Promise<number>;
    Update(args: { where: car_uniqueKey; data: car_without_PKs }): Promise<car | null>;
    Delete(args: car_uniqueKey): Promise<car | null>;
  };
  carimage: {
    Create(data: carimage): Promise<carimage | null>;
    Get(args: carimage_uniqueKey): Promise<carimage | null>;
    GetAll(args?: filtered_carimage): Promise<carimage[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_carimage): Promise<carimage[]>;
    Count(args?: filtered_carimage): Promise<number>;
    Update(args: { where: carimage_uniqueKey; data: carimage_without_PKs }): Promise<carimage | null>;
    Delete(args: carimage_uniqueKey): Promise<carimage | null>;
  };
  location: {
    Create(data: location): Promise<location | null>;
    Get(args: location_uniqueKey): Promise<location | null>;
    GetAll(args?: filtered_location): Promise<location[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_location): Promise<location[]>;
    Count(args?: filtered_location): Promise<number>;
    Update(args: { where: location_uniqueKey; data: location_without_PKs }): Promise<location | null>;
    Delete(args: location_uniqueKey): Promise<location | null>;
  };
  booking: {
    Create(data: booking): Promise<booking | null>;
    Get(args: booking_uniqueKey): Promise<booking | null>;
    GetAll(args?: filtered_booking): Promise<booking[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_booking): Promise<booking[]>;
    Count(args?: filtered_booking): Promise<number>;
    Update(args: { where: booking_uniqueKey; data: booking_without_PKs }): Promise<booking | null>;
    Delete(args: booking_uniqueKey): Promise<booking | null>;
  };
  service: {
    Create(data: service): Promise<service | null>;
    Get(args: service_uniqueKey): Promise<service | null>;
    GetAll(args?: filtered_service): Promise<service[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_service): Promise<service[]>;
    Count(args?: filtered_service): Promise<number>;
    Update(args: { where: service_uniqueKey; data: service_without_PKs }): Promise<service | null>;
    Delete(args: service_uniqueKey): Promise<service | null>;
  };
  faq: {
    Create(data: faq): Promise<faq | null>;
    Get(args: faq_uniqueKey): Promise<faq | null>;
    GetAll(args?: filtered_faq): Promise<faq[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_faq): Promise<faq[]>;
    Count(args?: filtered_faq): Promise<number>;
    Update(args: { where: faq_uniqueKey; data: faq_without_PKs }): Promise<faq | null>;
    Delete(args: faq_uniqueKey): Promise<faq | null>;
  };
  testimonial: {
    Create(data: testimonial): Promise<testimonial | null>;
    Get(args: testimonial_uniqueKey): Promise<testimonial | null>;
    GetAll(args?: filtered_testimonial): Promise<testimonial[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_testimonial): Promise<testimonial[]>;
    Count(args?: filtered_testimonial): Promise<number>;
    Update(args: { where: testimonial_uniqueKey; data: testimonial_without_PKs }): Promise<testimonial | null>;
    Delete(args: testimonial_uniqueKey): Promise<testimonial | null>;
  };
  article: {
    Create(data: article): Promise<article | null>;
    Get(args: article_uniqueKey): Promise<article | null>;
    GetAll(args?: filtered_article): Promise<article[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_article): Promise<article[]>;
    Count(args?: filtered_article): Promise<number>;
    Update(args: { where: article_uniqueKey; data: article_without_PKs }): Promise<article | null>;
    Delete(args: article_uniqueKey): Promise<article | null>;
  };
  contactinquiry: {
    Create(data: contactinquiry): Promise<contactinquiry | null>;
    Get(args: contactinquiry_uniqueKey): Promise<contactinquiry | null>;
    GetAll(args?: filtered_contactinquiry): Promise<contactinquiry[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_contactinquiry): Promise<contactinquiry[]>;
    Count(args?: filtered_contactinquiry): Promise<number>;
    Update(args: { where: contactinquiry_uniqueKey; data: contactinquiry_without_PKs }): Promise<contactinquiry | null>;
    Delete(args: contactinquiry_uniqueKey): Promise<contactinquiry | null>;
  };
};

