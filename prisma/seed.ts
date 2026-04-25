const { PrismaClient } = require('../prisma-generated/client');

const prisma = new PrismaClient();
const MODEL_NAMES = ["member", "carcategory", "car", "carimage", "location", "booking", "service", "faq", "testimonial", "article", "contactinquiry"];
const modelIdMap = {
  "member": new Map(),
  "carcategory": new Map(),
  "car": new Map(),
  "carimage": new Map(),
  "location": new Map(),
  "booking": new Map(),
  "service": new Map(),
  "faq": new Map(),
  "testimonial": new Map(),
  "article": new Map(),
  "contactinquiry": new Map()
};

// === Seed Functions Start ===
async function seedmember(prisma: any, modelIdMap: any): Promise<void> {
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const now = new Date();

  const memberData = [
    {
      account: "jason_bourne",
      password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
      email: "jason.bourne@treadstone.com",
      name: "Jason Bourne",
      phone: "0601234567",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/4fee6f0c537f41a7a483913513158ebc.png",
      role: "CUSTOMER",
      status: "ACTIVE",
      timeAnchor: -15
    },
    {
      account: "sarah.connor",
      password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
      email: "sarah.connor@sky.net",
      name: "Sarah Connor",
      phone: "0602345678",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/e901a58e683f4c6b9182d72178748f79.png",
      role: "CUSTOMER",
      status: "ACTIVE",
      timeAnchor: -25
    },
    {
      account: "tony_stark",
      password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
      email: "tony@starkindustries.com",
      name: "Tony Stark",
      phone: "0603456789",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/b50d1de74e3f48fd9c4f95e85891b7b5.png",
      role: "CUSTOMER",
      status: "ACTIVE",
      timeAnchor: -45
    },
    {
      account: "bruce.wayne",
      password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
      email: "bruce@wayneenterprises.com",
      name: "Bruce Wayne",
      phone: "0604567890",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/0d3c02c2f34f4c43bc4e4f491bb780fc.png",
      role: "CUSTOMER",
      status: "ACTIVE",
      timeAnchor: -75
    },
    {
      account: "clark_kent",
      password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
      email: "clark.kent@dailyplanet.com",
      name: "Clark Kent",
      phone: "0605678901",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/b30022648d424d9d9ffa8cbdb306f25c.png",
      role: "CUSTOMER",
      status: "DISABLED",
      timeAnchor: -85
    },
    {
      account: "nick_fury",
      password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
      email: "fury@shield.gov",
      name: "Nick Fury",
      phone: "0606789012",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/aabdee3e79c04554b5cf2c29241e0053.png",
      role: "ADMIN",
      status: "ACTIVE",
      timeAnchor: -120
    }
  ];

  modelIdMap["member"] = new Map<number, string>();

  for (let i = 0; i < memberData.length; i++) {
    const data = memberData[i];
    const anchor = addDays(now, data.timeAnchor);

    const record = await prisma.member.create({
      data: {
        account: data.account,
        password: data.password,
        email: data.email,
        name: data.name,
        phone: data.phone,
        avatarUrl: data.avatarUrl,
        role: data.role as any,
        status: data.status as any,
        createdAt: anchor,
        updatedAt: addDays(anchor, 5)
      }
    });

    modelIdMap["member"].set(i, record.id);
  }
}
async function seedcarcategory(prisma: any, modelIdMap: any): Promise<void> {
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const now = new Date();

  // Step 1: Define static data array
  const modelData = [
    {
      name: "Compact",
      slug: "compact",
      description: "Economical and perfect for city driving in Casablanca or Marrakech. Easy to park and great fuel efficiency.",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/a663025cc2a642c88051478935f2f3b0.png",
      displayOrder: 1,
      timeAnchor: -45 // last 90 days
    },
    {
      name: "Sedan",
      slug: "sedan",
      description: "Comfortable and spacious, ideal for longer trips between Moroccan cities. Offers a smooth ride with ample trunk space.",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/0b9430d2cfea4deead46f066e20746ab.png",
      displayOrder: 2,
      timeAnchor: -150 // last 365 days
    },
    {
      name: "SUV",
      slug: "suv",
      description: "Versatile vehicles with extra space, perfect for exploring the Atlas Mountains and enjoying scenic road trips comfortably.",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/bd11f71d3e114ceb9197cb58dafcd123.png",
      displayOrder: 3,
      timeAnchor: -200 // last 365 days
    },
    {
      name: "Luxury",
      slug: "luxury",
      description: "Premium vehicles offering ultimate comfort, advanced features, and style for your exceptional Moroccan journey.",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/b747c929ad4249bc8e3fcd889a564c10.png",
      displayOrder: 4,
      timeAnchor: -400 // older
    },
    {
      name: "Minivan",
      slug: "minivan",
      description: "Spacious family vehicles, perfect for group travel, ensuring everyone rides comfortably with extra room for luggage.",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/72f3224f36e841ecb288e4a3df8db50a.png",
      displayOrder: 5,
      timeAnchor: -500 // older
    },
    {
      name: "4x4",
      slug: "4x4",
      description: "Rugged off-road vehicles designed for desert adventures, tough terrains, and exploring the hidden gems of Morocco.",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/da3d775723a84385b746785ece82ac4f.png",
      displayOrder: 6,
      timeAnchor: -600 // older
    }
  ];

  // Step 2: Initialize current model's idMap
  modelIdMap["carcategory"] = new Map<number, string>();

  // Step 3: Iterate and create
  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    const anchor = addDays(now, data.timeAnchor);

    const record = await prisma.carcategory.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        imageUrl: data.imageUrl,
        displayOrder: data.displayOrder,
        createdAt: anchor,
        updatedAt: addDays(anchor, 5)
      }
    });

    // Write to current model's idMap
    modelIdMap["carcategory"].set(i, record.id);
  }
}
async function seedlocation(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const locationData = [
    {
      name: "Casablanca Mohammed V International Airport",
      slug: "casablanca-mohammed-v-airport",
      cityName: "Casablanca",
      description: "Conveniently located at Morocco's busiest airport, our Casablanca Airport branch offers a wide range of vehicles for your journey, from compact cars for city driving to spacious SUVs for longer trips across the country. Pick up your vehicle right after landing and start your Moroccan adventure immediately.",
      shortNote: "Terminal 1 Arrivals Hall",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/5ecd72b33ced4ad5946fb34c3e29d697.png",
      isAirport: true,
      airportName: "Mohammed V International Airport",
      airportCode: "CMN",
      address: "Nouasseur, Casablanca 20200, Morocco",
      displayOrder: 1,
      status: "ACTIVE",
      timeAnchor: -450
    },
    {
      name: "Marrakech Menara Airport",
      slug: "marrakech-menara-airport",
      cityName: "Marrakech",
      description: "Start your Red City experience with our Marrakech Menara Airport rental service. We offer premium and economy vehicles suited for exploring both the vibrant medina and the majestic Atlas Mountains nearby.",
      shortNote: "Main Terminal Arrivals",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/b474f0ad9523461eab16f931310bc6e7.png",
      isAirport: true,
      airportName: "Marrakech Menara Airport",
      airportCode: "RAK",
      address: "Menara, Marrakech 40000, Morocco",
      displayOrder: 2,
      status: "ACTIVE",
      timeAnchor: -400
    },
    {
      name: "Agadir Al Massira Airport",
      slug: "agadir-al-massira-airport",
      cityName: "Agadir",
      description: "Your gateway to the beautiful Atlantic coast. Our Agadir airport location provides reliable vehicles perfect for coastal drives and beach hopping along the scenic southern coastline of Morocco.",
      shortNote: "Arrivals Level",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/5257c81bae6a4ce495e66a755ee6d0cf.png",
      isAirport: true,
      airportName: "Agadir Al Massira Airport",
      airportCode: "AGA",
      address: "BP 2000, Agadir 80000, Morocco",
      displayOrder: 3,
      status: "ACTIVE",
      timeAnchor: -380
    },
    {
      name: "Tangier Ibn Battouta Airport",
      slug: "tangier-ibn-battouta-airport",
      cityName: "Tangier",
      description: "Discover northern Morocco starting from Tangier Airport. We offer modern vehicles ideal for coastal road trips towards Chefchaouen or exploring the Mediterranean coastline.",
      shortNote: "Arrivals Area",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/eabd1bad8bad4bedb31fdf96c536c8ff.png",
      isAirport: true,
      airportName: "Tangier Ibn Battouta Airport",
      airportCode: "TNG",
      address: "Aéroport Tanger-Ibn Batouta, Tanger, Morocco",
      displayOrder: 4,
      status: "ACTIVE",
      timeAnchor: -200
    },
    {
      name: "Rabat-Salé Airport",
      slug: "rabat-sale-airport",
      cityName: "Rabat",
      description: "Convenient car rental at the capital's airport. Perfect for business travelers or tourists looking to explore the administrative center of Morocco and nearby coastal towns.",
      shortNote: "Main Terminal Building",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/374e96474a6e47c3a857ebe46ea26019.png",
      isAirport: true,
      airportName: "Rabat-Salé Airport",
      airportCode: "RBA",
      address: "Aéroport de Rabat-Salé, Salé, Morocco",
      displayOrder: 5,
      status: "ACTIVE",
      timeAnchor: -150
    },
    {
      name: "Casablanca City Center",
      slug: "casablanca-city-center",
      cityName: "Casablanca",
      description: "Located in the heart of the business district, our downtown Casablanca branch is perfect for local rentals. Enjoy flexible pickup and drop-off times right in the city center.",
      shortNote: "Near Twin Center",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/efc89ba47b794b5d983dfde91ba90908.png",
      isAirport: false,
      airportName: null,
      airportCode: null,
      address: "Boulevard d'Anfa, Casablanca 20000, Morocco",
      displayOrder: 6,
      status: "ACTIVE",
      timeAnchor: -300
    },
    {
      name: "Marrakech Gueliz Downtown",
      slug: "marrakech-gueliz",
      cityName: "Marrakech",
      description: "Pick up your car from the modern Gueliz district of Marrakech. Ideal for those who prefer to settle into their hotel before taking a vehicle for longer excursions.",
      shortNote: "Avenue Mohammed V",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/fa8f7d59b41b44789686b6d30b2d8f18.png",
      isAirport: false,
      airportName: null,
      airportCode: null,
      address: "Avenue Mohammed V, Gueliz, Marrakech 40000, Morocco",
      displayOrder: 7,
      status: "ACTIVE",
      timeAnchor: -250
    },
    {
      name: "Agadir Tourist Sector",
      slug: "agadir-tourist-sector",
      cityName: "Agadir",
      description: "Conveniently situated near major hotels and the beach promenade. Rent a car for a few days to explore Paradise Valley or Taghazout at your own pace.",
      shortNote: "Boulevard du 20 Aout",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/1d15f3faffd44ed1a1ccce894e63fded.png",
      isAirport: false,
      airportName: null,
      airportCode: null,
      address: "Boulevard du 20 Aout, Agadir 80000, Morocco",
      displayOrder: 8,
      status: "ACTIVE",
      timeAnchor: -100
    },
    {
      name: "Tangier Ville Train Station",
      slug: "tangier-ville-station",
      cityName: "Tangier",
      description: "Arriving by high-speed train? Our branch at the Tangier Ville station allows for a seamless transition from rail to road, getting you to your destination faster.",
      shortNote: "Inside Al Boraq Station",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/f72d43c69ca7430ab2e5b17e790f82db.png",
      isAirport: false,
      airportName: null,
      airportCode: null,
      address: "Gare Tanger Ville, Tangier, Morocco",
      displayOrder: 9,
      status: "ACTIVE",
      timeAnchor: -60
    },
    {
      name: "Fes Saiss Airport",
      slug: "fes-saiss-airport",
      cityName: "Fes",
      description: "Explore the cultural and spiritual heart of Morocco. Our Fes airport location offers reliable cars to navigate the region and drive comfortably between the imperial cities.",
      shortNote: "Terminal 1 Arrivals",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/5ef0f84711f64c1197beb11b60ab27c4.png",
      isAirport: true,
      airportName: "Fes-Saiss Airport",
      airportCode: "FEZ",
      address: "Route d'Imouzzer, Fès, Morocco",
      displayOrder: 10,
      status: "ACTIVE",
      timeAnchor: -30
    },
    {
      name: "Ouarzazate City Branch",
      slug: "ouarzazate-city",
      cityName: "Ouarzazate",
      description: "The gateway to the Sahara Desert. Our Ouarzazate branch specializes in robust SUVs and 4x4 vehicles suitable for desert excursions and driving through the spectacular Dades Valley.",
      shortNote: "Avenue Moulay Rachid",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/34aa3f45e0f942e9b786b0d458b5e8dd.png",
      isAirport: false,
      airportName: null,
      airportCode: null,
      address: "Avenue Moulay Rachid, Ouarzazate 45000, Morocco",
      displayOrder: 11,
      status: "INACTIVE",
      timeAnchor: -15
    }
  ];

  modelIdMap["location"] = new Map<number, string>();

  for (let i = 0; i < locationData.length; i++) {
    const data = locationData[i];
    const anchor = addDays(baseDate, data.timeAnchor);

    const record = await prisma.location.create({
      data: {
        name: data.name,
        slug: data.slug,
        cityName: data.cityName,
        description: data.description,
        shortNote: data.shortNote,
        imageUrl: data.imageUrl,
        isAirport: data.isAirport,
        airportName: data.airportName,
        airportCode: data.airportCode,
        address: data.address,
        displayOrder: data.displayOrder,
        status: data.status as any,
        createdAt: anchor,
        updatedAt: anchor
      }
    });

    modelIdMap["location"].set(i, record.id);
  }
}
async function seedservice(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const serviceData = [
    {
      title: "Airport Pickup & Transfer",
      slug: "airport-pickup",
      description: "Start your Moroccan journey right with our prompt and reliable airport pickup service. We cover major airports like Casablanca, Marrakech, and Rabat, ensuring a smooth transition from flight to road.",
      iconUrl: "https://www.autocoder.cc/background/zaki_prod/generated/a480afcba86e47c386b8a322074c798e.png",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/e1d5f78a5a824967904931970f6a6d66.png",
      benefitsJson: { items: ["Meet & greet at arrival", "Flight tracking", "Help with luggage", "No waiting in taxi lines"] },
      displayOrder: 1,
      status: "ACTIVE",
      timeAnchor: -410
    },
    {
      title: "Long-Term Car Rental",
      slug: "long-term-rental",
      description: "Planning an extended stay in Morocco? Enjoy significant discounts and flexible terms with our long-term rental plans suited for months-long trips and seasonal vacations.",
      iconUrl: "https://www.autocoder.cc/background/zaki_prod/generated/f651729f60524685b47663b502f01989.png",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/d467e4c1878e4174b7f8fb490545d67c.png",
      benefitsJson: { items: ["Discounted monthly rates", "Free maintenance included", "Flexible mileage limits", "Dedicated support manager"] },
      displayOrder: 2,
      status: "ACTIVE",
      timeAnchor: -390
    },
    {
      title: "Chauffeur Driven Service",
      slug: "chauffeur-service",
      description: "Experience Morocco in ultimate comfort with our professional chauffeur service. Ideal for business trips, special occasions, or relaxing tours without the stress of navigating local traffic.",
      iconUrl: "https://www.autocoder.cc/background/zaki_prod/generated/6474450dd117482f9b8ad00d4a814403.png",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/03969c141ce34674aeaa852498a42c65.png",
      benefitsJson: { items: ["Professional local drivers", "Luxury vehicle options", "Customizable itineraries", "Stress-free navigation"] },
      displayOrder: 3,
      status: "ACTIVE",
      timeAnchor: -210
    },
    {
      title: "One-Way Rentals",
      slug: "one-way-rentals",
      description: "Pick up your car in one Moroccan city and drop it off in another. Perfect for flexible road trips from Tangier to Agadir without the need to backtrack to your starting point.",
      iconUrl: "https://www.autocoder.cc/background/zaki_prod/generated/1a688f76785f4624a3895735247367f6.png",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/bd5b091ee0464356851afd6f27fed9a4.png",
      benefitsJson: { items: ["Flexible drop-off locations", "Ideal for cross-country road trips", "Time-saving travel", "Wide network of branches"] },
      displayOrder: 4,
      status: "ACTIVE",
      timeAnchor: -150
    },
    {
      title: "GPS & Travel Extras",
      slug: "gps-travel-extras",
      description: "Enhance your rental with our essential add-ons including GPS navigation systems with updated Moroccan maps, certified child safety seats, and portable Wi-Fi hotspots for a seamless drive.",
      iconUrl: "https://www.autocoder.cc/background/zaki_prod/generated/24d92c8009854983b51c3191bede645a.png",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/f128fd4d0b9a4c92911037390c5f5a7a.png",
      benefitsJson: { items: ["Updated Moroccan maps", "Certified child seats", "Portable Wi-Fi routers", "Easy plug-and-play setup"] },
      displayOrder: 5,
      status: "ACTIVE",
      timeAnchor: -100
    },
    {
      title: "Corporate & Business Rental",
      slug: "corporate-rental",
      description: "Tailored car rental solutions for businesses operating in Morocco. We offer fleet management, corporate invoicing, and premium vehicle selections to meet your company's transportation needs.",
      iconUrl: "https://www.autocoder.cc/background/zaki_prod/generated/6a8a88d84f874b5cb35f6fd352e9e616.png",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/d928852715f94e38be71884a581824f5.png",
      benefitsJson: { items: ["Streamlined corporate billing", "Priority vehicle availability", "Executive car selection", "Dedicated account management"] },
      displayOrder: 6,
      status: "ACTIVE",
      timeAnchor: -60
    },
    {
      title: "24/7 Roadside Assistance",
      slug: "roadside-assistance",
      description: "Drive with absolute peace of mind knowing our dedicated roadside assistance team is available around the clock anywhere in Morocco to help with unexpected emergencies or breakdowns.",
      iconUrl: "https://www.autocoder.cc/background/zaki_prod/generated/4d28cfd17d7c47618db3010ed799ad25.png",
      imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/051942c88ec14d2b98e44f67291dda1a.png",
      benefitsJson: { items: ["24/7 national coverage", "Quick response times", "Towing service included", "Replacement vehicle provided"] },
      displayOrder: 7,
      status: "INACTIVE",
      timeAnchor: -25
    }
  ];

  modelIdMap["service"] = new Map<number, string>();

  for (let i = 0; i < serviceData.length; i++) {
    const data = serviceData[i];
    const anchor = addDays(baseDate, data.timeAnchor);
    
    const record = await prisma.service.create({
      data: {
        title: data.title,
        slug: data.slug,
        description: data.description,
        iconUrl: data.iconUrl,
        imageUrl: data.imageUrl,
        benefitsJson: data.benefitsJson,
        displayOrder: data.displayOrder,
        status: data.status,
        createdAt: anchor,
        updatedAt: addDays(anchor, 5)
      }
    });
    
    modelIdMap["service"].set(i, record.id);
  }
}
async function seedfaq(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const faqData = [
    // BOOKING
    {
      question: "How do I book a car in Morocco online through MoroRide?",
      answer: "Booking a car with MoroRide is very simple and completely secure. You can browse our diverse fleet of vehicles on our website, select your preferred dates and pickup location in Morocco, and proceed to checkout. We recommend booking in advance, especially during the high tourist season, to ensure the availability of your desired vehicle and to secure the best possible rates.",
      category: "BOOKING",
      displayOrder: 1,
      status: "ACTIVE",
      timeAnchor: -15
    },
    {
      question: "Can I cancel or modify my reservation if my travel plans change?",
      answer: "Yes, we understand that travel plans can change unexpectedly. You can modify or cancel your booking free of charge up to 48 hours before your scheduled pickup time. Any cancellations made within 48 hours of the pickup time may be subject to a nominal cancellation fee. Please review our detailed cancellation policy during checkout or contact our customer support team for assistance.",
      category: "BOOKING",
      displayOrder: 2,
      status: "ACTIVE",
      timeAnchor: -45
    },
    {
      question: "Do you require a security deposit when making a booking?",
      answer: "We do require a temporary pre-authorization on a valid credit card under the main driver's name when you pick up the vehicle. This security deposit ensures coverage for potential damages, traffic fines, or missing fuel. The blocked amount depends on the car category and the type of insurance coverage you choose, and it is fully released upon the safe return of the vehicle.",
      category: "BOOKING",
      displayOrder: 3,
      status: "ACTIVE",
      timeAnchor: -60
    },
    {
      question: "Are there age restrictions for renting a vehicle with MoroRide?",
      answer: "To rent a vehicle with us in Morocco, the main driver must be at least 21 years old and have held a valid driving license for a minimum of one year. However, for certain premium or larger vehicle categories, the minimum age requirement may be 25 years. A young driver surcharge may apply for drivers under 25 years of age.",
      category: "BOOKING",
      displayOrder: 4,
      status: "INACTIVE",
      timeAnchor: -80
    },

    // DOCUMENTS
    {
      question: "What documents are strictly required to rent a car in Morocco?",
      answer: "When picking up your rental vehicle, you must present a valid passport or Moroccan national ID card, a valid driving license held for at least one year, and a credit card in the main driver's name for the security deposit. We strictly require the physical documents; digital copies or photocopies are unfortunately not accepted at our rental desks.",
      category: "DOCUMENTS",
      displayOrder: 5,
      status: "ACTIVE",
      timeAnchor: -120
    },
    {
      question: "Do I need an International Driving Permit (IDP) to drive here?",
      answer: "If your driving license is printed in the Latin alphabet (such as English, French, or Spanish), it is generally accepted in Morocco, and an International Driving Permit is not legally required for short tourist stays. However, if your license is in a non-Latin script, an IDP is mandatory alongside your original national driving license.",
      category: "DOCUMENTS",
      displayOrder: 6,
      status: "ACTIVE",
      timeAnchor: -150
    },
    {
      question: "Can I use another person's credit card for the security deposit?",
      answer: "No, for security and insurance purposes, the credit card used for the security deposit must be physically presented at the rental desk and must exactly match the name of the main driver on the reservation. We cannot accept credit cards belonging to family members, friends, or corporate cards without the driver's name on them.",
      category: "DOCUMENTS",
      displayOrder: 7,
      status: "ACTIVE",
      timeAnchor: -200
    },
    {
      question: "Do you accept digital licenses on smartphones?",
      answer: "Currently, Moroccan authorities and our insurance partners require the presentation of a physical, valid driving license. Digital formats or smartphone applications displaying your driving license are not recognized as legally valid documents for renting a vehicle or during police checkpoints in Morocco.",
      category: "DOCUMENTS",
      displayOrder: 8,
      status: "ACTIVE",
      timeAnchor: -250
    },

    // PAYMENT
    {
      question: "What payment methods do you accept for the rental cost?",
      answer: "We accept major international credit and debit cards, including Visa and Mastercard, for both online booking prepayments and payments at the rental desk. While you can pay the rental fee in cash (Euros or Moroccan Dirhams) upon arrival, please note that a valid credit card in the main driver's name is still mandatory for the security deposit pre-authorization.",
      category: "PAYMENT",
      displayOrder: 9,
      status: "ACTIVE",
      timeAnchor: -300
    },
    {
      question: "Are there any hidden fees or unexpected charges I should know about?",
      answer: "We pride ourselves on transparency. The price you see during the booking process includes all mandatory taxes, standard insurance, and unlimited mileage. Extra charges only apply if you opt for additional services such as GPS, child seats, premium insurance coverage, or if the car is returned with less fuel than provided or exceptionally dirty.",
      category: "PAYMENT",
      displayOrder: 10,
      status: "ACTIVE",
      timeAnchor: -350
    },
    {
      question: "How long does it take for the security deposit to be unblocked?",
      answer: "Once the vehicle is returned in the same condition and inspected by our staff, we immediately instruct the bank to release the pre-authorization. However, depending on your bank's processing times and international clearing systems, it can take anywhere from 3 to 14 business days for the funds to reflect as available in your account.",
      category: "PAYMENT",
      displayOrder: 11,
      status: "ACTIVE",
      timeAnchor: -400
    },
    {
      question: "Do you charge extra for cross-border travel out of Morocco?",
      answer: "Our rental vehicles are strictly prohibited from leaving the geographical borders of Morocco. The insurance coverage provided is only valid within the Moroccan territory. Taking the vehicle across the border via ferry to Europe or any neighboring country is a violation of the rental agreement and voids all insurance protections.",
      category: "PAYMENT",
      displayOrder: 12,
      status: "INACTIVE",
      timeAnchor: -450
    },

    // INSURANCE
    {
      question: "What type of insurance is included in the standard rental rate?",
      answer: "Our standard rental rates always include basic Collision Damage Waiver (CDW) and Theft Protection (TP) with a deductible amount. This means that in the event of an accident or theft, your financial liability is capped at the maximum deductible specified in your rental agreement, provided you comply with the terms and conditions and obtain a proper police report.",
      category: "INSURANCE",
      displayOrder: 13,
      status: "ACTIVE",
      timeAnchor: -500
    },
    {
      question: "Do you offer full coverage to reduce my financial liability to zero?",
      answer: "Yes, for complete peace of mind while exploring Morocco, we highly recommend purchasing our Premium Full Coverage package. This optional insurance drastically reduces or entirely eliminates the deductible for collision and theft, and often includes additional protection for tires, glass, and mirrors, which are commonly excluded from standard basic coverage.",
      category: "INSURANCE",
      displayOrder: 14,
      status: "ACTIVE",
      timeAnchor: -550
    },
    {
      question: "What exactly should I do in case of an accident or breakdown?",
      answer: "In the unfortunate event of an accident, you must immediately contact the local authorities (police or gendarmerie) to obtain an official accident report, as this is strictly required by Moroccan insurance companies. Then, contact our 24/7 roadside assistance hotline. Do not move the vehicle unless it poses a severe safety hazard to other drivers.",
      category: "INSURANCE",
      displayOrder: 15,
      status: "ACTIVE",
      timeAnchor: -600
    },
    {
      question: "Does the standard insurance cover damage to tires or windshields?",
      answer: "No, standard Collision Damage Waiver does not cover damages to the undercarriage, tires, roof, or glass (including the windshield). If you are planning to drive on unpaved roads or want comprehensive protection against these common types of damages, we advise upgrading to our extended insurance coverage package during the booking process or at the counter.",
      category: "INSURANCE",
      displayOrder: 16,
      status: "ACTIVE",
      timeAnchor: -650
    },

    // AIRPORT_PICKUP
    {
      question: "How does the airport pickup process work at Moroccan airports?",
      answer: "We offer seamless meet-and-greet services at major Moroccan airports including Casablanca, Marrakech, Agadir, and Tangier. Upon your arrival, after clearing customs and collecting your luggage, our representative will be waiting for you in the arrivals hall holding a customized sign with your name. They will assist you with the paperwork and take you directly to your vehicle.",
      category: "AIRPORT_PICKUP",
      displayOrder: 17,
      status: "ACTIVE",
      timeAnchor: -700
    },
    {
      question: "Is there an additional fee for airport pickup or drop-off?",
      answer: "Airport pickup and drop-off during our regular business hours are generally included in your total rental quote when you select the airport as your location. However, an out-of-hours service fee may apply if your flight arrives late at night or departs very early in the morning outside of standard operating times.",
      category: "AIRPORT_PICKUP",
      displayOrder: 18,
      status: "ACTIVE",
      timeAnchor: -750
    },
    {
      question: "What happens if my flight is delayed and I arrive late?",
      answer: "When booking, we kindly ask you to provide your flight number. This allows our team to monitor your flight status in real-time. If your flight is delayed, our representative will adjust their schedule and wait for you. We guarantee that your vehicle will be held for you regardless of typical aviation delays.",
      category: "AIRPORT_PICKUP",
      displayOrder: 19,
      status: "ACTIVE",
      timeAnchor: -800
    },
    {
      question: "Can I return the car at the airport if my pickup was in the city?",
      answer: "Absolutely! We offer flexible one-way rentals, meaning you can pick up the vehicle at a downtown location or your hotel and return it directly at the airport before your departure. Please note that a one-way drop-off fee might apply depending on the distance between the two locations, which will be clearly calculated during the booking phase.",
      category: "AIRPORT_PICKUP",
      displayOrder: 20,
      status: "ACTIVE",
      timeAnchor: -850
    }
  ];

  modelIdMap["faq"] = new Map<number, string>();

  for (let i = 0; i < faqData.length; i++) {
    const data = faqData[i];
    const anchor = addDays(baseDate, data.timeAnchor);

    const record = await prisma.faq.create({
      data: {
        question: data.question,
        answer: data.answer,
        category: data.category as any,
        displayOrder: data.displayOrder,
        status: data.status as any,
        createdAt: anchor,
        updatedAt: addDays(anchor, Math.abs(Math.floor(data.timeAnchor / 2))) // slightly later update time
      }
    });

    modelIdMap["faq"].set(i, record.id);
  }
}
async function seedtestimonial(prisma: any, modelIdMap: any): Promise<void> {

  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const now = new Date();

  const testimonialData = [
    {
      customerName: "Michael R.",
      photoUrl: "https://www.autocoder.cc/background/zaki_prod/generated/15c4b6e911c2409ba1deb2e73459fe6c.png",
      travelerType: "Tourist",
      rating: 5,
      quote: "Renting a car for our family vacation in Morocco was seamless. Driving from Marrakech to the Atlas Mountains was incredible, and the SUV was perfectly maintained. Excellent service and highly transparent pricing!",
      displayOrder: 1,
      status: "ACTIVE",
      timeAnchor: -15
    },
    {
      customerName: "Sarah J.",
      photoUrl: "https://www.autocoder.cc/background/zaki_prod/generated/fc416d84e1c5429cac24b694001fb42e.png",
      travelerType: "Business Traveler",
      rating: 4,
      quote: "I frequently travel to Casablanca for business, and this service is a lifesaver. The airport pickup was extremely prompt, and the premium sedan I booked was immaculate. Highly recommended for corporate travel.",
      displayOrder: 2,
      status: "ACTIVE",
      timeAnchor: -60
    },
    {
      customerName: "David M.",
      photoUrl: "https://www.autocoder.cc/background/zaki_prod/generated/93e49fe18d324449ba58fdb62a01e242.png",
      travelerType: "Tourist",
      rating: 5,
      quote: "Our road trip along the Moroccan coast was unforgettable. The booking process was straightforward, with no hidden fees in Euros. The customer support team was very responsive when we extended our rental in Agadir.",
      displayOrder: 3,
      status: "ACTIVE",
      timeAnchor: -150
    },
    {
      customerName: "Elena V.",
      photoUrl: "https://www.autocoder.cc/background/zaki_prod/generated/b4f5b57660b34bb79cc2834450d4e16d.png",
      travelerType: "Business Traveler",
      rating: 5,
      quote: "Efficiency and reliability are what I look for, and MoroRide delivered exactly that. Getting from Rabat to Tangier was comfortable in their automatic transmission vehicle. A highly professional rental experience.",
      displayOrder: 4,
      status: "ACTIVE",
      timeAnchor: -210
    },
    {
      customerName: "James T.",
      photoUrl: "https://www.autocoder.cc/background/zaki_prod/generated/872a932e9c4c444a934db1f36908a588.png",
      travelerType: "Tourist",
      rating: 4,
      quote: "Exploring the medinas and driving to Chefchaouen was a dream. The compact car was ideal for narrow roads. The rental terms were clear, and exploring Morocco at our own pace was amazing.",
      displayOrder: 5,
      status: "ACTIVE",
      timeAnchor: -400
    },
    {
      customerName: "Nina K.",
      photoUrl: "https://www.autocoder.cc/background/zaki_prod/generated/5d13b903c9e54de4bdd9fc4bee1691a9.png",
      travelerType: "Tourist",
      rating: 3,
      quote: "Good experience overall, though we had a minor delay during pickup at Marrakech airport. The car ran perfectly throughout our desert trip. Would definitely use the service again with a bit more planning.",
      displayOrder: 6,
      status: "INACTIVE",
      timeAnchor: -450
    }
  ];

  modelIdMap["testimonial"] = new Map<number, string>();

  for (let i = 0; i < testimonialData.length; i++) {
    const data = testimonialData[i];
    const anchor = addDays(now, data.timeAnchor);

    const record = await prisma.testimonial.create({
      data: {
        customerName: data.customerName,
        photoUrl: data.photoUrl,
        travelerType: data.travelerType,
        rating: data.rating,
        quote: data.quote,
        displayOrder: data.displayOrder,
        status: data.status as any,
        createdAt: anchor,
        updatedAt: addDays(anchor, 2)
      }
    });

    modelIdMap["testimonial"].set(i, record.id);
  }
}
async function seedarticle(prisma: any, modelIdMap: any): Promise<void> {
  const now = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const articleData = [
    {
      title: "Ultimate Driving Guide in Morocco: Tips & Rules",
      slug: "ultimate-driving-guide-morocco",
      featuredImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/8e892ff6f247452fbe3d041bf0eca780.png",
      category: "DRIVING_GUIDE",
      excerpt: "Navigating Moroccan roads can be an adventure. Learn essential driving rules, speed limits, and tips for a safe and enjoyable journey across the country.",
      contentJson: {
        blocks: [
          { type: "heading", level: 2, text: "Introduction to Driving in Morocco" },
          { type: "paragraph", text: "Morocco offers breathtaking landscapes best explored by car. However, driving here requires understanding local traffic laws and customs." },
          { type: "heading", level: 3, text: "Important Traffic Rules" },
          { type: "list", style: "bullet", items: ["Drive on the right side of the road.", "Speed limits are strictly enforced: 120 km/h on highways, 100 km/h on national roads, and 60 km/h in urban areas.", "Seatbelts are mandatory for all passengers."] },
          { type: "heading", level: 3, text: "Navigating Roundabouts" },
          { type: "paragraph", text: "Roundabouts are common in Moroccan cities. Vehicles inside the roundabout generally have the right of way, but pay attention to signs." }
        ]
      },
      tagsJson: { items: ["driving rules", "safety", "morocco"] },
      estimatedReadTime: 5,
      timeAnchor: -10,
      status: "PUBLISHED"
    },
    {
      title: "How to Rent a Car at Casablanca Mohammed V Airport",
      slug: "rent-car-casablanca-airport",
      featuredImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/f8057ca79d0e4e31b1d107adaebe13fa.png",
      category: "AIRPORT_RENTAL",
      excerpt: "Arriving at Casablanca airport? Discover how to seamlessly rent a car upon arrival, find our rental counters, and hit the road quickly.",
      contentJson: {
        blocks: [
          { type: "heading", level: 2, text: "Renting at Casablanca Airport" },
          { type: "paragraph", text: "Mohammed V International Airport (CMN) is Morocco's busiest airport. Renting a car here is the most convenient way to start your Moroccan adventure." },
          { type: "heading", level: 3, text: "Finding Our Counters" },
          { type: "paragraph", text: "Our rental counters are conveniently located in Terminal 1 and Terminal 2 arrivals halls. Just follow the 'Car Rental' signs after baggage claim." },
          { type: "heading", level: 3, text: "Required Documents" },
          { type: "list", style: "bullet", items: ["Valid passport", "Driver's license (International Driving Permit recommended)", "Credit card in the main driver's name"] }
        ]
      },
      tagsJson: { items: ["airport rental", "casablanca", "car hire"] },
      estimatedReadTime: 4,
      timeAnchor: -25,
      status: "PUBLISHED"
    },
    {
      title: "The Ultimate 7-Day Morocco Road Trip Itinerary",
      slug: "7-day-morocco-road-trip",
      featuredImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/2d3fd5afc5be474ea3e242b4ddd2d6e3.png",
      category: "ROAD_TRIP",
      excerpt: "Plan the perfect one-week road trip through Morocco. From the bustling streets of Marrakech to the serene Sahara desert and Atlas Mountains.",
      contentJson: {
        blocks: [
          { type: "heading", level: 2, text: "A Week of Moroccan Wonders" },
          { type: "paragraph", text: "A 7-day road trip is just enough time to experience the diverse landscapes of Morocco. We recommend an SUV for maximum comfort." },
          { type: "heading", level: 3, text: "Day 1-2: Marrakech to Ait Benhaddou" },
          { type: "paragraph", text: "Start in Marrakech and drive through the spectacular Tizi n'Tichka pass in the High Atlas Mountains. Explore the ancient ksar of Ait Benhaddou." },
          { type: "heading", level: 3, text: "Day 3-4: Merzouga and the Sahara" },
          { type: "paragraph", text: "Continue to Merzouga. Park your rental car safely and take a camel trek into the Erg Chebbi dunes for a night under the stars." }
        ]
      },
      tagsJson: { items: ["road trip", "itinerary", "sahara"] },
      estimatedReadTime: 8,
      timeAnchor: -45,
      status: "PUBLISHED"
    },
    {
      title: "Top 5 Travel Tips for Renting a Car in Morocco",
      slug: "top-5-travel-tips-car-rental-morocco",
      featuredImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/faf247fc5168407da950d6f1b9a6f656.png",
      category: "TRAVEL_TIPS",
      excerpt: "Ensure a smooth car rental experience in Morocco with these top 5 expert tips, from insurance options to fuel policies.",
      contentJson: {
        blocks: [
          { type: "heading", level: 2, text: "Expert Tips for a Smooth Rental" },
          { type: "paragraph", text: "Renting a car is straightforward if you know what to expect. Here are our top tips to avoid any hiccups." },
          { type: "heading", level: 3, text: "1. Choose the Right Insurance" },
          { type: "paragraph", text: "Basic insurance is usually included, but upgrading to a comprehensive package with zero excess is highly recommended for peace of mind on Moroccan roads." },
          { type: "heading", level: 3, text: "2. Inspect the Vehicle Carefully" },
          { type: "paragraph", text: "Before leaving the lot, take photos or a video of the car's exterior and interior. Note any existing scratches on the rental agreement." }
        ]
      },
      tagsJson: { items: ["travel tips", "insurance", "car rental advice"] },
      estimatedReadTime: 6,
      timeAnchor: -60,
      status: "PUBLISHED"
    },
    {
      title: "Business Travel in Morocco: Why Renting a Car Makes Sense",
      slug: "business-travel-car-rental-morocco",
      featuredImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/bc96df154e0f4fcdbe572314837dd9ff.png",
      category: "BUSINESS_TRAVEL",
      excerpt: "Traveling to Morocco for business? Discover why renting a premium vehicle offers the flexibility and professionalism you need.",
      contentJson: {
        blocks: [
          { type: "heading", level: 2, text: "Maximizing Efficiency for Business Travelers" },
          { type: "paragraph", text: "For executives and professionals visiting Casablanca, Rabat, or Tangier, time is money. Relying on taxis can be unpredictable." },
          { type: "heading", level: 3, text: "The Benefits of Corporate Rentals" },
          { type: "list", style: "bullet", items: ["Arrive at meetings on time, every time.", "Travel between major economic hubs via the modern highway network comfortably.", "Choose from our premium fleet to maintain a professional image."] },
          { type: "heading", level: 3, text: "Long-Term Corporate Solutions" },
          { type: "paragraph", text: "We offer special monthly rates for extended business stays, providing flexibility and cost savings." }
        ]
      },
      tagsJson: { items: ["business travel", "corporate rental", "premium cars"] },
      estimatedReadTime: 4,
      timeAnchor: -90,
      status: "PUBLISHED"
    },
    {
      title: "Understanding Toll Roads in Morocco",
      slug: "understanding-toll-roads-morocco",
      featuredImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/a9a908977ba64124b65c5eab77061fc9.png",
      category: "DRIVING_GUIDE",
      excerpt: "Morocco has an excellent network of toll highways (Autoroutes). Learn how to use them, pay tolls, and save time on your journey.",
      contentJson: {
        blocks: [
          { type: "heading", level: 2, text: "The Moroccan Autoroute Network" },
          { type: "paragraph", text: "The toll highways connect major cities like Tangier, Rabat, Casablanca, Marrakech, and Agadir. They are safe, well-maintained, and fast." },
          { type: "heading", level: 3, text: "Paying Tolls" },
          { type: "paragraph", text: "Toll booths accept cash (Moroccan Dirhams). It's advisable to keep small bills and coins handy. Credit cards are generally not accepted at the booths." },
          { type: "heading", level: 3, text: "Jawaz Tag" },
          { type: "paragraph", text: "Some of our rental vehicles come equipped with a 'Jawaz' electronic toll tag, allowing you to pass through dedicated lanes without stopping." }
        ]
      },
      tagsJson: { items: ["toll roads", "highways", "driving guide"] },
      estimatedReadTime: 5,
      timeAnchor: -120,
      status: "PUBLISHED"
    },
    {
      title: "Marrakech Menara Airport Car Rental Guide",
      slug: "marrakech-airport-car-rental-guide",
      featuredImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/c46b09bf12b5463093a15b7eb5ef8fb3.png",
      category: "AIRPORT_RENTAL",
      excerpt: "Everything you need to know about picking up your rental car at Marrakech Menara Airport to start your adventure in the Red City.",
      contentJson: {
        blocks: [
          { type: "heading", level: 2, text: "Welcome to Marrakech" },
          { type: "paragraph", text: "Marrakech Menara Airport (RAK) is stunning, and picking up your car here is easy. It's the perfect gateway to the Atlas Mountains and the south." },
          { type: "heading", level: 3, text: "Pickup Process" },
          { type: "list", style: "bullet", items: ["Proceed to the car rental pavilion located just outside the arrivals terminal.", "Present your booking voucher and documents.", "A representative will walk you to your vehicle in the adjacent parking area."] }
        ]
      },
      tagsJson: { items: ["marrakech", "airport rental", "guide"] },
      estimatedReadTime: 3,
      timeAnchor: -150,
      status: "PUBLISHED"
    },
    {
      title: "Scenic Coastal Drive: Tangier to Essaouira",
      slug: "scenic-coastal-drive-tangier-essaouira",
      featuredImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/7ba534923d944a2692bebbc61e042ba6.png",
      category: "ROAD_TRIP",
      excerpt: "Experience the Atlantic breeze on this incredible coastal road trip from Tangier to Essaouira, stopping at historic seaside towns.",
      contentJson: {
        blocks: [
          { type: "heading", level: 2, text: "The Atlantic Coast Route" },
          { type: "paragraph", text: "This coastal drive offers a different perspective of Morocco, featuring ocean views, fresh seafood, and cooler temperatures." },
          { type: "heading", level: 3, text: "Highlights Along the Way" },
          { type: "list", style: "bullet", items: ["Rabat: Explore the capital city's historic Kasbah of the Udayas.", "El Jadida: Visit the Portuguese cisterns.", "Safi: Known for its vibrant pottery.", "Essaouira: The windy city, perfect for surfing and exploring the medina."] }
        ]
      },
      tagsJson: { items: ["coastal drive", "essaouira", "tangier"] },
      estimatedReadTime: 7,
      timeAnchor: -200,
      status: "PUBLISHED"
    },
    {
      title: "What to Do in Case of an Accident or Breakdown",
      slug: "accident-breakdown-guide-morocco",
      featuredImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/fc6fa1450c5e4e5ab10559eacec2468e.png",
      category: "DRIVING_GUIDE",
      excerpt: "While rare, emergencies can happen. Review this essential guide on the steps to take if you experience a breakdown or accident in Morocco.",
      contentJson: {
        blocks: [
          { type: "heading", level: 2, text: "Handling Emergencies on the Road" },
          { type: "paragraph", text: "Safety is our priority. If you encounter an issue with your rental vehicle, stay calm and follow these steps." },
          { type: "heading", level: 3, text: "In Case of Breakdown" },
          { type: "paragraph", text: "Pull over to a safe location, turn on your hazard lights, and set up the reflective triangle. Call our 24/7 roadside assistance number provided in your rental agreement." },
          { type: "heading", level: 3, text: "In Case of an Accident" },
          { type: "list", style: "bullet", items: ["Ensure everyone's safety and call medical help if needed.", "Do not move the vehicles unless they pose a severe hazard.", "Call the police (Dial 19 for urban areas, 177 for rural areas) to get a formal report (Constat Amiable).", "Notify our rental office immediately."] }
        ]
      },
      tagsJson: { items: ["emergency", "safety", "assistance"] },
      estimatedReadTime: 5,
      timeAnchor: -2,
      status: "DRAFT"
    },
    {
      title: "Upcoming Changes to Airport Rental Procedures",
      slug: "upcoming-changes-airport-rental",
      featuredImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/41ae36f18b894180b29a4282f3e45561.png",
      category: "AIRPORT_RENTAL",
      excerpt: "We are updating our airport pickup processes to make your rental experience even faster and more contactless.",
      contentJson: {
        blocks: [
          { type: "heading", level: 2, text: "Streamlining Your Arrival" },
          { type: "paragraph", text: "To serve you better, MoroRide is introducing a new digital check-in system for all airport locations." },
          { type: "heading", level: 3, text: "What to Expect" },
          { type: "paragraph", text: "Customers will soon be able to upload documents prior to arrival, allowing for a key-dispenser pickup option at major airports." }
        ]
      },
      tagsJson: { items: ["updates", "airport", "digital check-in"] },
      estimatedReadTime: 2,
      timeAnchor: -1,
      status: "DRAFT"
    }
  ];

  modelIdMap["article"] = new Map<number, string>();

  for (let i = 0; i < articleData.length; i++) {
    const data = articleData[i];
    const anchor = addDays(now, data.timeAnchor);
    const publishDate = data.status === "PUBLISHED" ? anchor : null;

    const record = await prisma.article.create({
      data: {
        title: data.title,
        slug: data.slug,
        featuredImageUrl: data.featuredImageUrl,
        category: data.category as any,
        excerpt: data.excerpt,
        contentJson: data.contentJson,
        tagsJson: data.tagsJson,
        estimatedReadTime: data.estimatedReadTime,
        publishDate: publishDate,
        status: data.status as any,
        createdAt: addDays(anchor, -2),
        updatedAt: anchor
      }
    });

    modelIdMap["article"].set(i, record.id);
  }
}
async function seedcontactinquiry(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const contactinquiryData = [
    {
      name: "John Doe",
      email: "johndoe.travel@example.com",
      phone: "0601234567",
      subject: "Question about airport pickup at Casablanca",
      message: "Hello, I will be arriving at Casablanca airport next week and would like to know if you offer airport pickup services for your SUV category. Thank you.",
      status: "UNREAD",
      timeAnchor: -2
    },
    {
      name: "Alice Smith",
      email: "alice.smith@gmail.com",
      phone: "0622334455",
      subject: "Long term rental pricing",
      message: "I am planning a road trip across Morocco for 3 weeks and I am interested in your monthly rates. Could you please send me more information about the discounts available for long duration rentals?",
      status: "UNREAD",
      timeAnchor: -5
    },
    {
      name: "Michael Johnson",
      email: "mjohnson88@yahoo.com",
      phone: "0633445566",
      subject: "Changing my booking dates",
      message: "Hi, I have a confirmed booking for next month but my flight dates have changed. Is it possible to modify the rental dates without any penalty fees? Please let me know the process.",
      status: "UNREAD",
      timeAnchor: -20
    },
    {
      name: "Sarah Williams",
      email: "swilliams.business@outlook.com",
      phone: "0644556677",
      subject: "Corporate account inquiry",
      message: "Our company frequently sends employees to Morocco for business. We would like to inquire about setting up a corporate account with special rates. Please let me know the requirements and procedures to establish this partnership.",
      status: "READ",
      timeAnchor: -45
    }
  ];

  modelIdMap["contactinquiry"] = new Map<number, string>();

  for (let i = 0; i < contactinquiryData.length; i++) {
    const data = contactinquiryData[i];
    const anchor = addDays(baseDate, data.timeAnchor);

    const record = await prisma.contactinquiry.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
        status: data.status as any,
        createdAt: anchor,
        updatedAt: anchor
      }
    });

    modelIdMap["contactinquiry"].set(i, record.id);
  }
}
async function seedcar(prisma: any, modelIdMap: any): Promise<void> {
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const now = new Date();

  // Step 1: Define static data array
  const modelData = [
    {
      categoryIdIndex: 0,
      modelName: "Renault Clio",
      slug: "renault-clio-01",
      shortDescription: "A practical and efficient compact car, perfect for navigating the busy streets of Casablanca.",
      description: "The Renault Clio offers a comfortable and smooth ride, making it an excellent choice for city tours and short trips around Morocco. With its compact size, it is easy to park and maneuver in tight spaces, while still providing enough room for luggage and passengers. Enjoy great fuel efficiency and modern features for a pleasant driving experience.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/ccd350b3112845a6995a1ec562a8d63b.png",
      year: 2022,
      color: "White",
      engine: "1.0L 3-cylinder",
      transmission: "MANUAL",
      fuelType: "PETROL",
      seats: 5,
      doors: 5,
      luggage: 2,
      dailyRate: 35.00,
      weeklyRate: 210.00,
      monthlyRate: 750.00,
      depositAmount: 300.00,
      minimumAge: 21,
      mileagePolicyText: "Unlimited mileage for rentals over 3 days.",
      fuelPolicyText: "Full to full. Please return the car with a full tank.",
      insuranceNote: "Basic insurance included. CDW available at extra cost.",
      driverLicenseRequirement: "Valid driver's license held for at least 1 year.",
      amenitiesJson: { "items": ["AC", "Bluetooth", "USB", "Radio"] },
      featured: true,
      sortOrder: 1,
      status: "AVAILABLE",
      timeAnchor: -15
    },
    {
      categoryIdIndex: 0,
      modelName: "Peugeot 208",
      slug: "peugeot-208-01",
      shortDescription: "Stylish and economical, the Peugeot 208 is ideal for your daily commute or exploring local sights.",
      description: "Experience the vibrant city life of Marrakech with the Peugeot 208. This compact car combines style, efficiency, and comfort. Its responsive handling and compact dimensions make it perfect for urban driving, while the modern interior ensures a pleasant journey. Ideal for couples or solo travelers looking for a reliable and affordable rental option.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/b5c49d3f15b542cc88acffc20c8e9267.png",
      year: 2023,
      color: "Blue",
      engine: "1.2L PureTech",
      transmission: "AUTOMATIC",
      fuelType: "PETROL",
      seats: 5,
      doors: 5,
      luggage: 2,
      dailyRate: 40.00,
      weeklyRate: 240.00,
      monthlyRate: 850.00,
      depositAmount: 350.00,
      minimumAge: 21,
      mileagePolicyText: "250 km per day included.",
      fuelPolicyText: "Same to same fuel policy.",
      insuranceNote: "Comprehensive insurance options available upon request.",
      driverLicenseRequirement: "Valid national or international driver's license.",
      amenitiesJson: { "items": ["AC", "Touchscreen", "Apple CarPlay", "Android Auto"] },
      featured: false,
      sortOrder: 2,
      status: "AVAILABLE",
      timeAnchor: -45
    },
    {
      categoryIdIndex: 0,
      modelName: "Dacia Sandero",
      slug: "dacia-sandero-01",
      shortDescription: "A reliable and spacious compact car offering excellent value for money on your Moroccan trip.",
      description: "The Dacia Sandero is a popular choice for budget-conscious travelers who don't want to compromise on space or reliability. It provides a surprisingly roomy interior for a compact car, making it comfortable for longer drives between cities like Rabat and Tangier. Enjoy a straightforward, no-nonsense driving experience with this dependable vehicle.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/72054c8894434672826f15de9dfe3f98.png",
      year: 2021,
      color: "Silver",
      engine: "1.0L TCe",
      transmission: "MANUAL",
      fuelType: "PETROL",
      seats: 5,
      doors: 5,
      luggage: 3,
      dailyRate: 30.00,
      weeklyRate: 180.00,
      monthlyRate: 650.00,
      depositAmount: 250.00,
      minimumAge: 21,
      mileagePolicyText: "Unlimited mileage for all rentals.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Third-party liability included.",
      driverLicenseRequirement: "License held for at least 2 years.",
      amenitiesJson: { "items": ["AC", "Bluetooth", "USB"] },
      featured: false,
      sortOrder: 3,
      status: "UNAVAILABLE",
      timeAnchor: -120
    },
    {
      categoryIdIndex: 0,
      modelName: "Fiat 500",
      slug: "fiat-500-01",
      shortDescription: "Iconic Italian design meets practical urban mobility. Perfect for a stylish getaway.",
      description: "Make a statement with the Fiat 500. This iconic compact car is not only incredibly stylish but also highly practical for navigating narrow city streets. Its retro charm is matched by modern features, providing a fun and comfortable driving experience. Perfect for a romantic weekend in Chefchaouen or a quick trip along the coast.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/0b461d07e1784be39f474015528da41a.png",
      year: 2022,
      color: "Red",
      engine: "1.0L Hybrid",
      transmission: "MANUAL",
      fuelType: "HYBRID",
      seats: 4,
      doors: 3,
      luggage: 1,
      dailyRate: 45.00,
      weeklyRate: 270.00,
      monthlyRate: 950.00,
      depositAmount: 400.00,
      minimumAge: 23,
      mileagePolicyText: "200 km per day included.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Basic CDW included.",
      driverLicenseRequirement: "Valid driver's license.",
      amenitiesJson: { "items": ["AC", "Bluetooth", "Sunroof", "USB"] },
      featured: true,
      sortOrder: 4,
      status: "AVAILABLE",
      timeAnchor: -200
    },
    {
      categoryIdIndex: 1,
      modelName: "Skoda Octavia",
      slug: "skoda-octavia-01",
      shortDescription: "A spacious and comfortable sedan, perfect for family trips or business travel across Morocco.",
      description: "The Skoda Octavia sets the standard for space and comfort in the sedan category. With its massive trunk and generous legroom, it is the ideal vehicle for long journeys from Casablanca to Agadir. The smooth ride, quiet cabin, and advanced safety features ensure that you and your passengers travel in complete comfort and security.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/4883ed80abf24e8aa20b655d91c2a65a.png",
      year: 2023,
      color: "Black",
      engine: "2.0L TDI",
      transmission: "AUTOMATIC",
      fuelType: "DIESEL",
      seats: 5,
      doors: 4,
      luggage: 4,
      dailyRate: 60.00,
      weeklyRate: 360.00,
      monthlyRate: 1200.00,
      depositAmount: 500.00,
      minimumAge: 25,
      mileagePolicyText: "Unlimited mileage.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Premium insurance package recommended.",
      driverLicenseRequirement: "Valid license held for 2+ years.",
      amenitiesJson: { "items": ["AC", "GPS", "Bluetooth", "Cruise Control", "Parking Sensors"] },
      featured: true,
      sortOrder: 5,
      status: "AVAILABLE",
      timeAnchor: -10
    },
    {
      categoryIdIndex: 1,
      modelName: "Toyota Corolla",
      slug: "toyota-corolla-01",
      shortDescription: "Renowned for its reliability and fuel efficiency, the Corolla is a smart choice for any journey.",
      description: "Experience peace of mind with the Toyota Corolla, a sedan known worldwide for its exceptional reliability. Its hybrid engine offers impressive fuel economy, making it an eco-friendly and cost-effective option for touring Morocco. The comfortable interior and smooth handling make every drive, whether short or long, a pleasant experience.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/da48b567440a4fc98d0bd5673b5e303b.png",
      year: 2022,
      color: "White",
      engine: "1.8L Hybrid",
      transmission: "AUTOMATIC",
      fuelType: "HYBRID",
      seats: 5,
      doors: 4,
      luggage: 3,
      dailyRate: 55.00,
      weeklyRate: 330.00,
      monthlyRate: 1100.00,
      depositAmount: 450.00,
      minimumAge: 23,
      mileagePolicyText: "300 km per day included.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Basic coverage included.",
      driverLicenseRequirement: "Valid driver's license.",
      amenitiesJson: { "items": ["AC", "Rear Camera", "Bluetooth", "Lane Assist"] },
      featured: false,
      sortOrder: 6,
      status: "AVAILABLE",
      timeAnchor: -60
    },
    {
      categoryIdIndex: 1,
      modelName: "Volkswagen Passat",
      slug: "vw-passat-01",
      shortDescription: "A premium sedan offering a refined driving experience and sophisticated design.",
      description: "Elevate your travel experience with the Volkswagen Passat. This premium sedan combines elegant design with a refined and powerful engine, perfect for business trips or luxurious getaways. Enjoy the high-quality interior materials, advanced infotainment system, and exceptional comfort as you cruise along the Moroccan highways.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/57578c89dddf465881882b6a67cdfe94.png",
      year: 2021,
      color: "Grey",
      engine: "2.0L TSI",
      transmission: "AUTOMATIC",
      fuelType: "PETROL",
      seats: 5,
      doors: 4,
      luggage: 4,
      dailyRate: 70.00,
      weeklyRate: 420.00,
      monthlyRate: 1400.00,
      depositAmount: 600.00,
      minimumAge: 25,
      mileagePolicyText: "Unlimited mileage.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Comprehensive insurance required.",
      driverLicenseRequirement: "Valid license held for 3+ years.",
      amenitiesJson: { "items": ["AC", "Leather Seats", "GPS", "Bluetooth", "Heated Seats"] },
      featured: false,
      sortOrder: 7,
      status: "MAINTENANCE",
      timeAnchor: -150
    },
    {
      categoryIdIndex: 1,
      modelName: "Hyundai Elantra",
      slug: "hyundai-elantra-01",
      shortDescription: "A modern and stylish sedan with advanced safety features and a comfortable ride.",
      description: "The Hyundai Elantra stands out with its bold design and comprehensive suite of safety features. It offers a smooth and quiet ride, making it a great companion for exploring the diverse landscapes of Morocco. The spacious cabin and user-friendly technology ensure that both driver and passengers stay connected and comfortable throughout the journey.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/d293eab7b27448fc8a6548db3c040c1a.png",
      year: 2023,
      color: "Blue",
      engine: "1.6L MPI",
      transmission: "AUTOMATIC",
      fuelType: "PETROL",
      seats: 5,
      doors: 4,
      luggage: 3,
      dailyRate: 50.00,
      weeklyRate: 300.00,
      monthlyRate: 1000.00,
      depositAmount: 400.00,
      minimumAge: 21,
      mileagePolicyText: "250 km per day included.",
      fuelPolicyText: "Same to same.",
      insuranceNote: "Standard insurance included.",
      driverLicenseRequirement: "Valid national driver's license.",
      amenitiesJson: { "items": ["AC", "Bluetooth", "Apple CarPlay", "Android Auto", "Rear Camera"] },
      featured: false,
      sortOrder: 8,
      status: "AVAILABLE",
      timeAnchor: -250
    },
    {
      categoryIdIndex: 2,
      modelName: "Dacia Duster",
      slug: "dacia-duster-01",
      shortDescription: "A robust and capable SUV, perfect for adventurous road trips across Morocco's diverse terrains.",
      description: "The Dacia Duster is the ultimate vehicle for exploring Morocco. Whether you are driving through the bustling cities, cruising along the coastal roads, or venturing into the Atlas Mountains, this robust SUV handles it all with ease. It offers high ground clearance, a spacious interior, and practical features, making it the perfect companion for your Moroccan adventure.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/5dc2b70bdf0643b090177252f6dc280e.png",
      year: 2022,
      color: "Orange",
      engine: "1.5L dCi",
      transmission: "MANUAL",
      fuelType: "DIESEL",
      seats: 5,
      doors: 5,
      luggage: 4,
      dailyRate: 45.00,
      weeklyRate: 270.00,
      monthlyRate: 900.00,
      depositAmount: 400.00,
      minimumAge: 23,
      mileagePolicyText: "Unlimited mileage.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Off-road insurance extension available.",
      driverLicenseRequirement: "Valid license held for 2+ years.",
      amenitiesJson: { "items": ["AC", "Bluetooth", "Roof Rails", "Cruise Control"] },
      featured: true,
      sortOrder: 9,
      status: "AVAILABLE",
      timeAnchor: -20
    },
    {
      categoryIdIndex: 2,
      modelName: "Hyundai Tucson",
      slug: "hyundai-tucson-01",
      shortDescription: "A stylish and comfortable SUV offering a premium driving experience for families and groups.",
      description: "Experience luxury and comfort with the Hyundai Tucson. This modern SUV features a sleek design, a spacious and refined interior, and a host of advanced technology features. It is ideal for families or groups traveling across Morocco, providing a smooth ride, excellent visibility, and ample cargo space for all your luggage and souvenirs.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/50083d95be0245c89678b3d7e7d3a9ae.png",
      year: 2023,
      color: "White",
      engine: "1.6L T-GDI Hybrid",
      transmission: "AUTOMATIC",
      fuelType: "HYBRID",
      seats: 5,
      doors: 5,
      luggage: 4,
      dailyRate: 70.00,
      weeklyRate: 420.00,
      monthlyRate: 1350.00,
      depositAmount: 600.00,
      minimumAge: 25,
      mileagePolicyText: "300 km per day included.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Comprehensive coverage included.",
      driverLicenseRequirement: "Valid driver's license.",
      amenitiesJson: { "items": ["AC", "Panoramic Sunroof", "Leather Seats", "GPS", "Bluetooth"] },
      featured: true,
      sortOrder: 10,
      status: "AVAILABLE",
      timeAnchor: -80
    },
    {
      categoryIdIndex: 2,
      modelName: "Kia Sportage",
      slug: "kia-sportage-01",
      shortDescription: "A dynamic and versatile SUV designed for both city driving and weekend getaways.",
      description: "The Kia Sportage combines sporty design with practical functionality. Its dynamic handling makes it enjoyable to drive on winding roads, while the comfortable cabin ensures a relaxing journey for all passengers. With its generous cargo capacity and advanced safety systems, the Sportage is a reliable and stylish choice for your Moroccan travels.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/bac4be904f80469188d1a557dbbbdf1f.png",
      year: 2022,
      color: "Red",
      engine: "2.0L CRDi",
      transmission: "AUTOMATIC",
      fuelType: "DIESEL",
      seats: 5,
      doors: 5,
      luggage: 4,
      dailyRate: 65.00,
      weeklyRate: 390.00,
      monthlyRate: 1250.00,
      depositAmount: 550.00,
      minimumAge: 25,
      mileagePolicyText: "Unlimited mileage.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Basic CDW included.",
      driverLicenseRequirement: "Valid license held for 2+ years.",
      amenitiesJson: { "items": ["AC", "Rear Camera", "Bluetooth", "Alloy Wheels"] },
      featured: false,
      sortOrder: 11,
      status: "UNAVAILABLE",
      timeAnchor: -180
    },
    {
      categoryIdIndex: 2,
      modelName: "Peugeot 3008",
      slug: "peugeot-3008-01",
      shortDescription: "An award-winning SUV featuring a stunning interior and an exceptional driving experience.",
      description: "Step into the future with the Peugeot 3008. This SUV is renowned for its innovative i-Cockpit, which provides a unique and immersive driving experience. The striking exterior design is matched by a luxurious interior, making every journey a pleasure. Enjoy the perfect blend of performance, efficiency, and style as you explore the beauty of Morocco.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/2b5063fb87e84d98891daceb5a9f9c4e.png",
      year: 2021,
      color: "Grey",
      engine: "1.5L BlueHDi",
      transmission: "AUTOMATIC",
      fuelType: "DIESEL",
      seats: 5,
      doors: 5,
      luggage: 4,
      dailyRate: 60.00,
      weeklyRate: 360.00,
      monthlyRate: 1150.00,
      depositAmount: 500.00,
      minimumAge: 25,
      mileagePolicyText: "250 km per day included.",
      fuelPolicyText: "Same to same.",
      insuranceNote: "Standard insurance included.",
      driverLicenseRequirement: "Valid national driver's license.",
      amenitiesJson: { "items": ["AC", "Digital Instrument Cluster", "GPS", "Bluetooth"] },
      featured: false,
      sortOrder: 12,
      status: "AVAILABLE",
      timeAnchor: -300
    },
    {
      categoryIdIndex: 3,
      modelName: "Mercedes-Benz E-Class",
      slug: "mercedes-e-class-01",
      shortDescription: "The epitome of luxury and sophistication, offering unparalleled comfort and prestige.",
      description: "Experience the ultimate in automotive luxury with the Mercedes-Benz E-Class. This prestigious vehicle is designed for those who demand the highest standards of comfort, safety, and performance. Whether you are attending a business meeting in Casablanca or embarking on a luxurious tour of Morocco, the E-Class ensures you arrive in style and total relaxation.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/28d28aeb0868418ba68741b761863912.png",
      year: 2023,
      color: "Black",
      engine: "2.0L Turbo",
      transmission: "AUTOMATIC",
      fuelType: "PETROL",
      seats: 5,
      doors: 4,
      luggage: 4,
      dailyRate: 150.00,
      weeklyRate: 900.00,
      monthlyRate: 3000.00,
      depositAmount: 1500.00,
      minimumAge: 30,
      mileagePolicyText: "200 km per day included. Extra km charged at €0.50/km.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Premium comprehensive insurance required.",
      driverLicenseRequirement: "Valid license held for 5+ years.",
      amenitiesJson: { "items": ["AC", "Premium Leather", "Burmester Audio", "GPS", "Ambient Lighting"] },
      featured: true,
      sortOrder: 13,
      status: "AVAILABLE",
      timeAnchor: -5
    },
    {
      categoryIdIndex: 3,
      modelName: "BMW 5 Series",
      slug: "bmw-5-series-01",
      shortDescription: "A dynamic and elegant luxury sedan, delivering a thrilling driving experience and premium features.",
      description: "The BMW 5 Series perfectly balances sporty performance with luxurious comfort. Its powerful engine and agile handling make it a joy to drive, while the refined interior provides a serene environment for passengers. Featuring cutting-edge technology and premium materials, the 5 Series is the ideal choice for discerning travelers exploring Morocco.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/1ced4ee7da2141a28e6d24dd3f0ec853.png",
      year: 2022,
      color: "Dark Blue",
      engine: "2.0L TwinPower Turbo",
      transmission: "AUTOMATIC",
      fuelType: "PETROL",
      seats: 5,
      doors: 4,
      luggage: 4,
      dailyRate: 140.00,
      weeklyRate: 840.00,
      monthlyRate: 2800.00,
      depositAmount: 1400.00,
      minimumAge: 30,
      mileagePolicyText: "250 km per day included.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Premium comprehensive insurance required.",
      driverLicenseRequirement: "Valid license held for 5+ years.",
      amenitiesJson: { "items": ["AC", "Leather Seats", "Harman Kardon Audio", "GPS", "Head-Up Display"] },
      featured: true,
      sortOrder: 14,
      status: "AVAILABLE",
      timeAnchor: -50
    },
    {
      categoryIdIndex: 3,
      modelName: "Audi A6",
      slug: "audi-a6-01",
      shortDescription: "A sophisticated and technologically advanced luxury sedan with exceptional ride comfort.",
      description: "The Audi A6 impresses with its sleek design, advanced technology, and exceptionally comfortable ride. Its spacious cabin features high-quality materials and intuitive digital interfaces. Whether navigating city traffic or cruising on the highway, the A6 delivers a smooth, quiet, and refined driving experience, perfect for luxury travel in Morocco.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/676df9b37054432cb351a9bf892c0f48.png",
      year: 2023,
      color: "Silver",
      engine: "2.0L TFSI",
      transmission: "AUTOMATIC",
      fuelType: "HYBRID",
      seats: 5,
      doors: 4,
      luggage: 4,
      dailyRate: 145.00,
      weeklyRate: 870.00,
      monthlyRate: 2900.00,
      depositAmount: 1450.00,
      minimumAge: 30,
      mileagePolicyText: "200 km per day included.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Premium comprehensive insurance required.",
      driverLicenseRequirement: "Valid license held for 5+ years.",
      amenitiesJson: { "items": ["AC", "Leather Seats", "Virtual Cockpit", "GPS", "Matrix LED Headlights"] },
      featured: false,
      sortOrder: 15,
      status: "MAINTENANCE",
      timeAnchor: -160
    },
    {
      categoryIdIndex: 3,
      modelName: "Tesla Model S",
      slug: "tesla-model-s-01",
      shortDescription: "Experience the future of driving with this high-performance, fully electric luxury sedan.",
      description: "Embrace sustainable luxury with the Tesla Model S. This fully electric sedan offers breathtaking acceleration, zero emissions, and a minimalist, high-tech interior. Enjoy the expansive touchscreen interface and advanced autopilot features as you travel between major Moroccan cities equipped with charging infrastructure. A truly unique driving experience.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/c6ff7ea447564ed185410912fd376a84.png",
      year: 2022,
      color: "White",
      engine: "Dual Motor All-Wheel Drive",
      transmission: "AUTOMATIC",
      fuelType: "ELECTRIC",
      seats: 5,
      doors: 5,
      luggage: 5,
      dailyRate: 160.00,
      weeklyRate: 960.00,
      monthlyRate: 3200.00,
      depositAmount: 1600.00,
      minimumAge: 30,
      mileagePolicyText: "Unlimited mileage.",
      fuelPolicyText: "Return with at least 50% charge.",
      insuranceNote: "Premium comprehensive insurance required.",
      driverLicenseRequirement: "Valid license held for 5+ years.",
      amenitiesJson: { "items": ["AC", "Autopilot", "Premium Audio", "GPS", "Panoramic Roof"] },
      featured: false,
      sortOrder: 16,
      status: "AVAILABLE",
      timeAnchor: -280
    },
    {
      categoryIdIndex: 4,
      modelName: "Volkswagen Multivan",
      slug: "vw-multivan-01",
      shortDescription: "A versatile and spacious minivan, perfect for large families or group tours in Morocco.",
      description: "The Volkswagen Multivan offers exceptional space and versatility for group travel. With flexible seating arrangements and generous headroom, it ensures that all passengers travel in comfort, even on long journeys. The ample luggage space means you never have to compromise on what to bring, making it ideal for extended family holidays or group excursions.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/4d02c0d6168d4861ac6187544614eee2.png",
      year: 2021,
      color: "Black",
      engine: "2.0L TDI",
      transmission: "AUTOMATIC",
      fuelType: "DIESEL",
      seats: 7,
      doors: 4,
      luggage: 6,
      dailyRate: 90.00,
      weeklyRate: 540.00,
      monthlyRate: 1800.00,
      depositAmount: 800.00,
      minimumAge: 25,
      mileagePolicyText: "Unlimited mileage.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Comprehensive insurance recommended.",
      driverLicenseRequirement: "Valid license held for 3+ years.",
      amenitiesJson: { "items": ["AC", "Bluetooth", "Sliding Doors", "Cruise Control"] },
      featured: true,
      sortOrder: 17,
      status: "AVAILABLE",
      timeAnchor: -25
    },
    {
      categoryIdIndex: 4,
      modelName: "Ford Tourneo Custom",
      slug: "ford-tourneo-01",
      shortDescription: "A comfortable and practical people mover, offering ample space and reliable performance.",
      description: "The Ford Tourneo Custom is designed to transport people and luggage with ease and comfort. Its refined interior, smooth ride, and powerful yet efficient engine make it a practical choice for exploring Morocco with a large group. The flexible seating options and modern features ensure a pleasant journey for everyone on board.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/c1629994cfc444de93be9fe8307d570c.png",
      year: 2022,
      color: "Silver",
      engine: "2.0L EcoBlue",
      transmission: "MANUAL",
      fuelType: "DIESEL",
      seats: 9,
      doors: 4,
      luggage: 7,
      dailyRate: 85.00,
      weeklyRate: 510.00,
      monthlyRate: 1700.00,
      depositAmount: 750.00,
      minimumAge: 25,
      mileagePolicyText: "300 km per day included.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Basic CDW included.",
      driverLicenseRequirement: "Valid license held for 3+ years.",
      amenitiesJson: { "items": ["AC", "Bluetooth", "USB Ports", "Parking Sensors"] },
      featured: false,
      sortOrder: 18,
      status: "AVAILABLE",
      timeAnchor: -90
    },
    {
      categoryIdIndex: 4,
      modelName: "Mercedes-Benz Vito",
      slug: "mercedes-vito-01",
      shortDescription: "A premium minivan that combines space, practicality, and the renowned Mercedes comfort.",
      description: "Travel in comfort and style with the Mercedes-Benz Vito. This premium minivan provides ample space for passengers and luggage, along with the high-quality finish and ride comfort expected from a Mercedes. It is an excellent choice for executive transport or families looking for a more luxurious group travel experience in Morocco.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/ecb9efaca7bb4139a910d4188db2b716.png",
      year: 2023,
      color: "White",
      engine: "2.0L CDI",
      transmission: "AUTOMATIC",
      fuelType: "DIESEL",
      seats: 8,
      doors: 4,
      luggage: 6,
      dailyRate: 110.00,
      weeklyRate: 660.00,
      monthlyRate: 2200.00,
      depositAmount: 1000.00,
      minimumAge: 25,
      mileagePolicyText: "250 km per day included.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Comprehensive insurance recommended.",
      driverLicenseRequirement: "Valid license held for 3+ years.",
      amenitiesJson: { "items": ["AC", "Leather Seats", "Bluetooth", "GPS", "Tinted Windows"] },
      featured: false,
      sortOrder: 19,
      status: "UNAVAILABLE",
      timeAnchor: -220
    },
    {
      categoryIdIndex: 4,
      modelName: "Hyundai H-1",
      slug: "hyundai-h1-01",
      shortDescription: "A reliable and robust 8-seater, offering great value and comfortable seating for groups.",
      description: "The Hyundai H-1 is a dependable and spacious people carrier, ideal for group travel across Morocco. It offers a comfortable ride, a powerful engine suitable for varied terrains, and plenty of room for all passengers and their belongings. A practical and cost-effective solution for large families or tour groups.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/b4e1a7eeca3c4fe69eb4af5a8f253d3f.png",
      year: 2021,
      color: "Grey",
      engine: "2.5L CRDi",
      transmission: "MANUAL",
      fuelType: "DIESEL",
      seats: 8,
      doors: 4,
      luggage: 6,
      dailyRate: 75.00,
      weeklyRate: 450.00,
      monthlyRate: 1500.00,
      depositAmount: 700.00,
      minimumAge: 25,
      mileagePolicyText: "Unlimited mileage.",
      fuelPolicyText: "Same to same.",
      insuranceNote: "Basic coverage included.",
      driverLicenseRequirement: "Valid license held for 3+ years.",
      amenitiesJson: { "items": ["AC", "Bluetooth", "Rear AC Vents"] },
      featured: false,
      sortOrder: 20,
      status: "AVAILABLE",
      timeAnchor: -320
    },
    {
      categoryIdIndex: 5,
      modelName: "Toyota Land Cruiser Prado",
      slug: "toyota-prado-01",
      shortDescription: "The legendary 4x4, built to conquer the toughest terrains while providing premium comfort.",
      description: "The Toyota Land Cruiser Prado is the ultimate off-road vehicle for your Moroccan adventure. Renowned for its legendary durability and capability, it effortlessly handles desert dunes, rocky mountain trails, and rough roads. Inside, you'll find a spacious and luxurious cabin, ensuring that your rugged journey is also incredibly comfortable.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/144301ba32dd487f93fed4b0593c18ca.png",
      year: 2023,
      color: "White",
      engine: "2.8L D-4D",
      transmission: "AUTOMATIC",
      fuelType: "DIESEL",
      seats: 7,
      doors: 5,
      luggage: 5,
      dailyRate: 120.00,
      weeklyRate: 720.00,
      monthlyRate: 2400.00,
      depositAmount: 1200.00,
      minimumAge: 25,
      mileagePolicyText: "Unlimited mileage.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Off-road insurance extension required for desert driving.",
      driverLicenseRequirement: "Valid license held for 3+ years.",
      amenitiesJson: { "items": ["AC", "4WD", "GPS", "Bluetooth", "Leather Seats"] },
      featured: true,
      sortOrder: 21,
      status: "AVAILABLE",
      timeAnchor: -30
    },
    {
      categoryIdIndex: 5,
      modelName: "Jeep Wrangler",
      slug: "jeep-wrangler-01",
      shortDescription: "An iconic off-roader, perfect for experiencing the open air and rugged landscapes of Morocco.",
      description: "Embrace the spirit of adventure with the Jeep Wrangler. This iconic 4x4 is built for off-road exploration, allowing you to venture off the beaten path and discover Morocco's hidden gems. With its removable roof and doors, you can truly connect with the stunning environments, from the Atlas Mountains to the Sahara Desert.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/c1955be6c2d74923b34c546d92b8c0fc.png",
      year: 2022,
      color: "Red",
      engine: "2.0L Turbo",
      transmission: "AUTOMATIC",
      fuelType: "PETROL",
      seats: 5,
      doors: 4,
      luggage: 3,
      dailyRate: 110.00,
      weeklyRate: 660.00,
      monthlyRate: 2200.00,
      depositAmount: 1100.00,
      minimumAge: 25,
      mileagePolicyText: "250 km per day included.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Off-road insurance extension required for desert driving.",
      driverLicenseRequirement: "Valid license held for 3+ years.",
      amenitiesJson: { "items": ["AC", "4WD", "Bluetooth", "Removable Roof"] },
      featured: true,
      sortOrder: 22,
      status: "AVAILABLE",
      timeAnchor: -110
    },
    {
      categoryIdIndex: 5,
      modelName: "Mitsubishi Pajero Sport",
      slug: "mitsubishi-pajero-01",
      shortDescription: "A tough and reliable 4x4 SUV, offering excellent off-road capability and family comfort.",
      description: "The Mitsubishi Pajero Sport is a versatile and robust 4x4, ready to tackle any adventure in Morocco. It combines tough off-road credentials with a comfortable, well-equipped interior, making it suitable for both challenging trails and long highway drives. A dependable choice for exploring the country's diverse landscapes with confidence.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/84454f1d414548d99c1e104effc7b59b.png",
      year: 2021,
      color: "Silver",
      engine: "2.4L DI-D",
      transmission: "AUTOMATIC",
      fuelType: "DIESEL",
      seats: 7,
      doors: 5,
      luggage: 5,
      dailyRate: 95.00,
      weeklyRate: 570.00,
      monthlyRate: 1900.00,
      depositAmount: 900.00,
      minimumAge: 25,
      mileagePolicyText: "Unlimited mileage.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Standard 4x4 insurance included.",
      driverLicenseRequirement: "Valid license held for 3+ years.",
      amenitiesJson: { "items": ["AC", "4WD", "Bluetooth", "Rear Camera"] },
      featured: false,
      sortOrder: 23,
      status: "UNAVAILABLE",
      timeAnchor: -240
    },
    {
      categoryIdIndex: 5,
      modelName: "Nissan Patrol",
      slug: "nissan-patrol-01",
      shortDescription: "A massive and powerful 4x4, designed for supreme comfort and uncompromising off-road performance.",
      description: "Experience the ultimate in power and luxury with the Nissan Patrol. This legendary 4x4 dominates the toughest terrains while pampering its occupants with a spacious, premium interior. Whether you are navigating vast sand dunes or cruising across the country, the Patrol delivers an imposing and incredibly comfortable ride.",
      primaryImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/aaa9d9629a6b4e729a3df6463652fc5c.png",
      year: 2022,
      color: "Black",
      engine: "5.6L V8",
      transmission: "AUTOMATIC",
      fuelType: "PETROL",
      seats: 8,
      doors: 5,
      luggage: 6,
      dailyRate: 150.00,
      weeklyRate: 900.00,
      monthlyRate: 3000.00,
      depositAmount: 1500.00,
      minimumAge: 30,
      mileagePolicyText: "200 km per day included.",
      fuelPolicyText: "Full to full.",
      insuranceNote: "Premium off-road insurance required.",
      driverLicenseRequirement: "Valid license held for 5+ years.",
      amenitiesJson: { "items": ["AC", "4WD", "Leather Seats", "Rear Entertainment System", "Cool Box"] },
      featured: false,
      sortOrder: 24,
      status: "AVAILABLE",
      timeAnchor: -350
    }
  ];

  // Step 2: Initialize current model's idMap
  modelIdMap["car"] = new Map<number, string>();

  // Step 3: Iterate and create
  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    const categoryId = modelIdMap["carcategory"].get(data.categoryIdIndex);
    const anchor = addDays(now, data.timeAnchor);

    if (categoryId) {
      const record = await prisma.car.create({
        data: {
          categoryId: categoryId,
          modelName: data.modelName,
          slug: data.slug,
          shortDescription: data.shortDescription,
          description: data.description,
          primaryImageUrl: data.primaryImageUrl,
          year: data.year,
          color: data.color,
          engine: data.engine,
          transmission: data.transmission as any,
          fuelType: data.fuelType as any,
          seats: data.seats,
          doors: data.doors,
          luggage: data.luggage,
          dailyRate: data.dailyRate,
          weeklyRate: data.weeklyRate,
          monthlyRate: data.monthlyRate,
          depositAmount: data.depositAmount,
          minimumAge: data.minimumAge,
          mileagePolicyText: data.mileagePolicyText,
          fuelPolicyText: data.fuelPolicyText,
          insuranceNote: data.insuranceNote,
          driverLicenseRequirement: data.driverLicenseRequirement,
          amenitiesJson: data.amenitiesJson,
          featured: data.featured,
          sortOrder: data.sortOrder,
          status: data.status as any,
          createdAt: anchor,
          updatedAt: addDays(anchor, 5)
        }
      });

      // Write to current model's idMap
      modelIdMap["car"].set(i, record.id);
    }
  }
}
async function seedcarimage(prisma: any, modelIdMap: any): Promise<void> {
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const now = new Date();

  // Step 1: Define static data array
  const modelData = [
    { carIndex: 0, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/e8cb1f87cc6d44bcaf93ce72f1677ddb.png", altText: "Renault Clio Front View", sortOrder: 1, timeAnchor: -10 },
    { carIndex: 0, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/0ddd2ac42f754ef5a38911d235e88ddb.png", altText: "Renault Clio Side View", sortOrder: 2, timeAnchor: -12 },
    { carIndex: 0, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/0acf0e51e3474664a6f123c0624dca6f.png", altText: "Renault Clio Interior Dashboard", sortOrder: 3, timeAnchor: -15 },
    { carIndex: 1, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/8ba10b971d0a40ba88bc6a7edbb5652b.png", altText: "Peugeot 208 Exterior Front", sortOrder: 1, timeAnchor: -40 },
    { carIndex: 1, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/70e5340a38df45d4a90fd8e0a757fdce.png", altText: "Peugeot 208 Rear View", sortOrder: 2, timeAnchor: -42 },
    { carIndex: 1, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/7f5635af13bc4103b63af03db2a2a99a.png", altText: "Peugeot 208 Front Seats", sortOrder: 3, timeAnchor: -45 },
    { carIndex: 2, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/0af34912a68249b6aec2c44c9752ba87.png", altText: "Dacia Sandero Silver Exterior", sortOrder: 1, timeAnchor: -115 },
    { carIndex: 2, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/f852a8bacbf34a0789831ff7247d4257.png", altText: "Dacia Sandero Trunk Space", sortOrder: 2, timeAnchor: -118 },
    { carIndex: 2, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/83f58aad9f77404b9c292ef4905eb49c.png", altText: "Dacia Sandero Steering Wheel", sortOrder: 3, timeAnchor: -120 },
    { carIndex: 3, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/42926617aa1041be91eb3f9abd86b686.png", altText: "Fiat 500 Red Urban Setting", sortOrder: 1, timeAnchor: -195 },
    { carIndex: 3, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/75d8213b8b034a948acc54c8090feb6a.png", altText: "Fiat 500 Side Profile", sortOrder: 2, timeAnchor: -198 },
    { carIndex: 3, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/01b50ad17b8840c89a24fae88089709d.png", altText: "Fiat 500 Interior Details", sortOrder: 3, timeAnchor: -200 },
    { carIndex: 4, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/a4c91bca05fd47a1bcf47f6a63c87263.png", altText: "Skoda Octavia Black Sedan", sortOrder: 1, timeAnchor: -5 },
    { carIndex: 4, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/94c6cfe418b242d7894d12e34e8b04cc.png", altText: "Skoda Octavia Spacious Rear Seats", sortOrder: 2, timeAnchor: -8 },
    { carIndex: 4, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/25ee63ffb14b4aea8fc7ea6bf0fc5761.png", altText: "Skoda Octavia Dashboard View", sortOrder: 3, timeAnchor: -10 },
    { carIndex: 5, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/096aec12978046d195761a0e02b41459.png", altText: "Toyota Corolla White Hybrid", sortOrder: 1, timeAnchor: -55 },
    { carIndex: 5, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/636aa69324b641798879a8f7194c7693.png", altText: "Toyota Corolla Side Angle", sortOrder: 2, timeAnchor: -58 },
    { carIndex: 5, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/b95bda5ece384b7dafefd95e36b7cb20.png", altText: "Toyota Corolla Infotainment System", sortOrder: 3, timeAnchor: -60 },
    { carIndex: 6, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/e4ce31ce41d3404897aea060fa8d4ed7.png", altText: "VW Passat Grey Front", sortOrder: 1, timeAnchor: -145 },
    { carIndex: 6, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/f2c011777eda43e7bac497ee03f3ab65.png", altText: "VW Passat Premium Leather Seats", sortOrder: 2, timeAnchor: -148 },
    { carIndex: 6, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/e3a20edac9d64b3b9b92e9d41855f931.png", altText: "VW Passat Rear View", sortOrder: 3, timeAnchor: -150 },
    { carIndex: 7, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/042c76413c594918b0f46a3a863ae97d.png", altText: "Hyundai Elantra Blue Front", sortOrder: 1, timeAnchor: -245 },
    { carIndex: 7, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/8c0a8b7f72b649fbadb3a49abbb28444.png", altText: "Hyundai Elantra Modern Dashboard", sortOrder: 2, timeAnchor: -248 },
    { carIndex: 7, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/d5252f94e72e4b2aa6bc7bff290a5411.png", altText: "Hyundai Elantra Side Profile", sortOrder: 3, timeAnchor: -250 },
    { carIndex: 8, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/257f15aa9a744f07b51969136b3ae1ca.png", altText: "Dacia Duster Orange Off-road", sortOrder: 1, timeAnchor: -15 },
    { carIndex: 8, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/1597fc9f1f0d4341bd753b77a3d367c7.png", altText: "Dacia Duster Rear Angle", sortOrder: 2, timeAnchor: -18 },
    { carIndex: 8, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/e1fd90d5d9244603ac15b80a39025dce.png", altText: "Dacia Duster Practical Interior", sortOrder: 3, timeAnchor: -20 },
    { carIndex: 9, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/623382e20729479493c891312265dc03.png", altText: "Hyundai Tucson White SUV", sortOrder: 1, timeAnchor: -75 },
    { carIndex: 9, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/deeb7e7775ab4b45a617a139c1bd6046.png", altText: "Hyundai Tucson Panoramic Sunroof", sortOrder: 2, timeAnchor: -78 },
    { carIndex: 9, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/9c28387f57804f85b0936c0cc566700b.png", altText: "Hyundai Tucson High-Tech Dash", sortOrder: 3, timeAnchor: -80 },
    { carIndex: 10, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/5c1e63e13bf747038cffbdc757de125e.png", altText: "Kia Sportage Red Exterior", sortOrder: 1, timeAnchor: -175 },
    { carIndex: 10, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/20742af33753432587f807411ffe3060.png", altText: "Kia Sportage Rear View", sortOrder: 2, timeAnchor: -178 },
    { carIndex: 10, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/f25fdcab2b3b4b3a85276dc19c50a0d5.png", altText: "Kia Sportage Driver Seat", sortOrder: 3, timeAnchor: -180 },
    { carIndex: 11, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/adcd1612f2fa437e87d13ce26292956c.png", altText: "Peugeot 3008 Grey Front", sortOrder: 1, timeAnchor: -295 },
    { carIndex: 11, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/414401f41e21405eb96709948f1a7d9c.png", altText: "Peugeot 3008 i-Cockpit", sortOrder: 2, timeAnchor: -298 },
    { carIndex: 11, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/62da2086188e4f7885e59bca3d5cb2ce.png", altText: "Peugeot 3008 Side Profile", sortOrder: 3, timeAnchor: -300 },
    { carIndex: 12, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/a758f0b2c6dc487e9ab50041e28ddfb0.png", altText: "Mercedes E-Class Black Luxury", sortOrder: 1, timeAnchor: -2 },
    { carIndex: 12, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/975a0ee9c87e4f3e8c3c194594127d13.png", altText: "Mercedes E-Class Premium Interior", sortOrder: 2, timeAnchor: -4 },
    { carIndex: 12, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/151abd53757e4afd80a11d0f41d13cf2.png", altText: "Mercedes E-Class Rear Executive Seats", sortOrder: 3, timeAnchor: -5 },
    { carIndex: 13, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/bc3fd86266354e94bcbc19e4d0875e72.png", altText: "BMW 5 Series Dark Blue", sortOrder: 1, timeAnchor: -45 },
    { carIndex: 13, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/1aab03a03e814c118ef4548ca01fd978.png", altText: "BMW 5 Series Digital Cluster", sortOrder: 2, timeAnchor: -48 },
    { carIndex: 13, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/06371c5161d14c4598edc54a65730f7d.png", altText: "BMW 5 Series Side View", sortOrder: 3, timeAnchor: -50 },
    { carIndex: 14, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/d2439c82114046eea1b16a38e27d1cbb.png", altText: "Audi A6 Silver Sedan", sortOrder: 1, timeAnchor: -155 },
    { carIndex: 14, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/9e1e1a327013419bae90fc4d785799ef.png", altText: "Audi A6 Matrix LED Headlights", sortOrder: 2, timeAnchor: -158 },
    { carIndex: 14, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/fbafb97d7ae74d94a6be8ce40d18e2da.png", altText: "Audi A6 Virtual Cockpit", sortOrder: 3, timeAnchor: -160 },
    { carIndex: 15, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/58a4614f872842e8826c780e0ca3c886.png", altText: "Tesla Model S White Electric", sortOrder: 1, timeAnchor: -275 },
    { carIndex: 15, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/7f6461791af54f9b9ec6adffc9f52391.png", altText: "Tesla Model S Large Touchscreen", sortOrder: 2, timeAnchor: -278 },
    { carIndex: 15, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/30862aea1b1e4c17ad5624c29a16f91c.png", altText: "Tesla Model S Minimalist Interior", sortOrder: 3, timeAnchor: -280 },
    { carIndex: 16, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/f7144a795fdc4deeab0897301b4a1a66.png", altText: "VW Multivan Black Minivan", sortOrder: 1, timeAnchor: -20 },
    { carIndex: 16, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/507ec582afd54e8397a9995bec2eff57.png", altText: "VW Multivan Spacious Seating", sortOrder: 2, timeAnchor: -23 },
    { carIndex: 16, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/a748049a20d74142a829e15cef42dfd3.png", altText: "VW Multivan Sliding Doors", sortOrder: 3, timeAnchor: -25 },
    { carIndex: 17, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/8fe34c2d13454722b873f1f9d5ef8aa2.png", altText: "Ford Tourneo Silver Van", sortOrder: 1, timeAnchor: -85 },
    { carIndex: 17, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/ecc737b8fce64de1b7964e8712868163.png", altText: "Ford Tourneo Flexible Interior", sortOrder: 2, timeAnchor: -88 },
    { carIndex: 17, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/e73499916d994a58a14365b70214b11a.png", altText: "Ford Tourneo Front View", sortOrder: 3, timeAnchor: -90 },
    { carIndex: 18, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/69ba354e56c3467aa211443cf6e97f91.png", altText: "Mercedes Vito White Premium Van", sortOrder: 1, timeAnchor: -215 },
    { carIndex: 18, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/d1263bbbac5e477080c16cdbba798306.png", altText: "Mercedes Vito Passenger Seats", sortOrder: 2, timeAnchor: -218 },
    { carIndex: 18, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/9ca582abe65c4fcfbe14c8e00fa168f4.png", altText: "Mercedes Vito Driver Cabin", sortOrder: 3, timeAnchor: -220 },
    { carIndex: 19, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/2f3d6b1222b044c8b2bf8457ec325bdc.png", altText: "Hyundai H-1 Grey Carrier", sortOrder: 1, timeAnchor: -315 },
    { carIndex: 19, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/f3353b1e87784beca26ab89e3ff6eb48.png", altText: "Hyundai H-1 Rear Seating", sortOrder: 2, timeAnchor: -318 },
    { carIndex: 19, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/63b37a87dce24ea7afc78a4bc80d5fd1.png", altText: "Hyundai H-1 Side Angle", sortOrder: 3, timeAnchor: -320 },
    { carIndex: 20, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/ec87bd0e39124ecaa179257da2827177.png", altText: "Toyota Prado White 4x4", sortOrder: 1, timeAnchor: -25 },
    { carIndex: 20, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/47bf816b74544b6ba598bfddab208b2a.png", altText: "Toyota Prado Off-road capability", sortOrder: 2, timeAnchor: -28 },
    { carIndex: 20, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/6653e04d28b34d469c363baf2df531ea.png", altText: "Toyota Prado Premium Cabin", sortOrder: 3, timeAnchor: -30 },
    { carIndex: 21, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/079d40fb10ea4365afeeba5b32e956a9.png", altText: "Jeep Wrangler Red Rugged", sortOrder: 1, timeAnchor: -105 },
    { carIndex: 21, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/bfe909b0298b45158baa25a0b441eb11.png", altText: "Jeep Wrangler Open Roof", sortOrder: 2, timeAnchor: -108 },
    { carIndex: 21, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/56cef4d994794d84a3b8b0edee252a7e.png", altText: "Jeep Wrangler Interior", sortOrder: 3, timeAnchor: -110 },
    { carIndex: 22, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/bb9aa6d96f444b32a602982948d3e768.png", altText: "Mitsubishi Pajero Silver SUV", sortOrder: 1, timeAnchor: -235 },
    { carIndex: 22, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/a867340ffa194432b20a40807ccd9bbe.png", altText: "Mitsubishi Pajero 7-Seater", sortOrder: 2, timeAnchor: -238 },
    { carIndex: 22, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/7b41ea9729e040f98fe5c6ee55a24d6b.png", altText: "Mitsubishi Pajero Dashboard", sortOrder: 3, timeAnchor: -240 },
    { carIndex: 23, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/d0f07511c9ae4e139e1c713d380e02de.png", altText: "Nissan Patrol Black Massive 4x4", sortOrder: 1, timeAnchor: -345 },
    { carIndex: 23, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/786b566ddd364a28a6bebf5a5543390b.png", altText: "Nissan Patrol Luxurious Interior", sortOrder: 2, timeAnchor: -348 },
    { carIndex: 23, imageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/b7ec72dc9f654deb999f0e39fbcca668.png", altText: "Nissan Patrol Rear Seats Space", sortOrder: 3, timeAnchor: -350 }
  ];

  // Step 2: Initialize current model's idMap
  modelIdMap["carimage"] = new Map<number, string>();

  // Step 3: Iterate and create
  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    const carId = modelIdMap["car"].get(data.carIndex);

    if (carId) {
      const anchor = addDays(now, data.timeAnchor);
      
      const record = await prisma.carimage.create({
        data: {
          carId: carId,
          imageUrl: data.imageUrl,
          altText: data.altText,
          sortOrder: data.sortOrder,
          createdAt: anchor,
          updatedAt: addDays(anchor, 1)
        }
      });

      // Write to current model's idMap
      modelIdMap["carimage"].set(i, record.id);
    }
  }
}
async function seedbooking(prisma: any, modelIdMap: any): Promise<void> {
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const now = new Date();

  // booking requires memberId, carId, pickupLocationId, dropoffLocationId
  // Valid parent conditions based on blueprint and rules:
  // member: roles CUSTOMER/ADMIN, status ACTIVE
  // car: status AVAILABLE
  // location: status ACTIVE

  const bookingData = [
    {
      bookingCode: "BK-MRR-1001",
      memberIndex: 0,
      carIndex: 0,
      pickupLocationIndex: 0,
      dropoffLocationIndex: 5,
      totalDays: 5,
      oneWay: true,
      rateType: "DAILY",
      rateAmount: 35.00,
      totalPrice: 175.00,
      depositAmount: 300.00,
      customerNameSnapshot: "Jason Bourne",
      customerEmailSnapshot: "jason.bourne@treadstone.com",
      customerPhoneSnapshot: "0601234567",
      customerMessage: "Please ensure the car has a full tank.",
      adminNotes: "Customer is a frequent renter.",
      status: "COMPLETED",
      timeAnchor: -80,
      pickupOffset: -75
    },
    {
      bookingCode: "BK-MRR-1002",
      memberIndex: 1,
      carIndex: 1,
      pickupLocationIndex: 1,
      dropoffLocationIndex: 1,
      totalDays: 14,
      oneWay: false,
      rateType: "WEEKLY",
      rateAmount: 240.00,
      totalPrice: 480.00,
      depositAmount: 350.00,
      customerNameSnapshot: "Sarah Connor",
      customerEmailSnapshot: "sarah.connor@sky.net",
      customerPhoneSnapshot: "0602345678",
      customerMessage: "I need a child seat if possible.",
      adminNotes: "Child seat provided free of charge.",
      status: "COMPLETED",
      timeAnchor: -60,
      pickupOffset: -55
    },
    {
      bookingCode: "BK-MRR-1003",
      memberIndex: 2,
      carIndex: 3,
      pickupLocationIndex: 2,
      dropoffLocationIndex: 7,
      totalDays: 3,
      oneWay: true,
      rateType: "DAILY",
      rateAmount: 45.00,
      totalPrice: 135.00,
      depositAmount: 400.00,
      customerNameSnapshot: "Tony Stark",
      customerEmailSnapshot: "tony@starkindustries.com",
      customerPhoneSnapshot: "0603456789",
      customerMessage: "I prefer the red Fiat 500.",
      adminNotes: "Red Fiat confirmed.",
      status: "COMPLETED",
      timeAnchor: -40,
      pickupOffset: -35
    },
    {
      bookingCode: "BK-MRR-1004",
      memberIndex: 3,
      carIndex: 4,
      pickupLocationIndex: 3,
      dropoffLocationIndex: 3,
      totalDays: 30,
      oneWay: false,
      rateType: "MONTHLY",
      rateAmount: 1200.00,
      totalPrice: 1200.00,
      depositAmount: 500.00,
      customerNameSnapshot: "Bruce Wayne",
      customerEmailSnapshot: "bruce@wayneenterprises.com",
      customerPhoneSnapshot: "0604567890",
      customerMessage: "Need a reliable car for a long business trip.",
      adminNotes: "VIP customer, ensure top condition.",
      status: "COMPLETED",
      timeAnchor: -45,
      pickupOffset: -40
    },
    {
      bookingCode: "BK-MRR-1005",
      memberIndex: 5,
      carIndex: 5,
      pickupLocationIndex: 4,
      dropoffLocationIndex: 4,
      totalDays: 7,
      oneWay: false,
      rateType: "WEEKLY",
      rateAmount: 330.00,
      totalPrice: 330.00,
      depositAmount: 450.00,
      customerNameSnapshot: "Nick Fury",
      customerEmailSnapshot: "fury@shield.gov",
      customerPhoneSnapshot: "0606789012",
      customerMessage: "Arriving on flight AF1234.",
      adminNotes: "Flight tracked, no delays expected.",
      status: "ACTIVE",
      timeAnchor: -10,
      pickupOffset: -5
    },
    {
      bookingCode: "BK-MRR-1006",
      memberIndex: 0,
      carIndex: 7,
      pickupLocationIndex: 5,
      dropoffLocationIndex: 5,
      totalDays: 2,
      oneWay: false,
      rateType: "DAILY",
      rateAmount: 50.00,
      totalPrice: 100.00,
      depositAmount: 400.00,
      customerNameSnapshot: "Jason Bourne",
      customerEmailSnapshot: "jason.bourne@treadstone.com",
      customerPhoneSnapshot: "0601234567",
      customerMessage: "Just need it for the weekend.",
      adminNotes: "Standard pickup process.",
      status: "ACTIVE",
      timeAnchor: -5,
      pickupOffset: -2
    },
    {
      bookingCode: "BK-MRR-1007",
      memberIndex: 1,
      carIndex: 8,
      pickupLocationIndex: 6,
      dropoffLocationIndex: 6,
      totalDays: 10,
      oneWay: false,
      rateType: "DAILY",
      rateAmount: 45.00,
      totalPrice: 450.00,
      depositAmount: 400.00,
      customerNameSnapshot: "Sarah Connor",
      customerEmailSnapshot: "sarah.connor@sky.net",
      customerPhoneSnapshot: "0602345678",
      customerMessage: "Planning a trip to the Atlas Mountains.",
      adminNotes: "Advised on mountain driving conditions.",
      status: "ACTIVE",
      timeAnchor: -8,
      pickupOffset: -3
    },
    {
      bookingCode: "BK-MRR-1008",
      memberIndex: 2,
      carIndex: 9,
      pickupLocationIndex: 7,
      dropoffLocationIndex: 1,
      totalDays: 5,
      oneWay: true,
      rateType: "DAILY",
      rateAmount: 70.00,
      totalPrice: 350.00,
      depositAmount: 600.00,
      customerNameSnapshot: "Tony Stark",
      customerEmailSnapshot: "tony@starkindustries.com",
      customerPhoneSnapshot: "0603456789",
      customerMessage: "Dropping off at Marrakech airport.",
      adminNotes: "One-way fee applied.",
      status: "ACTIVE",
      timeAnchor: -6,
      pickupOffset: -1
    },
    {
      bookingCode: "BK-MRR-1009",
      memberIndex: 3,
      carIndex: 11,
      pickupLocationIndex: 8,
      dropoffLocationIndex: 8,
      totalDays: 21,
      oneWay: false,
      rateType: "WEEKLY",
      rateAmount: 360.00,
      totalPrice: 1080.00,
      depositAmount: 500.00,
      customerNameSnapshot: "Bruce Wayne",
      customerEmailSnapshot: "bruce@wayneenterprises.com",
      customerPhoneSnapshot: "0604567890",
      customerMessage: "Long term rental.",
      adminNotes: "Discount applied for 3 weeks.",
      status: "CONFIRMED",
      timeAnchor: -15,
      pickupOffset: 2
    },
    {
      bookingCode: "BK-MRR-1010",
      memberIndex: 5,
      carIndex: 12,
      pickupLocationIndex: 9,
      dropoffLocationIndex: 9,
      totalDays: 4,
      oneWay: false,
      rateType: "DAILY",
      rateAmount: 150.00,
      totalPrice: 600.00,
      depositAmount: 1500.00,
      customerNameSnapshot: "Nick Fury",
      customerEmailSnapshot: "fury@shield.gov",
      customerPhoneSnapshot: "0606789012",
      customerMessage: "Need luxury transport for a VIP guest.",
      adminNotes: "Car detailed and ready.",
      status: "CONFIRMED",
      timeAnchor: -20,
      pickupOffset: 5
    },
    {
      bookingCode: "BK-MRR-1011",
      memberIndex: 0,
      carIndex: 13,
      pickupLocationIndex: 0,
      dropoffLocationIndex: 0,
      totalDays: 30,
      oneWay: false,
      rateType: "MONTHLY",
      rateAmount: 2800.00,
      totalPrice: 2800.00,
      depositAmount: 1400.00,
      customerNameSnapshot: "Jason Bourne",
      customerEmailSnapshot: "jason.bourne@treadstone.com",
      customerPhoneSnapshot: "0601234567",
      customerMessage: "Monthly rental for business.",
      adminNotes: "Corporate rate applied.",
      status: "CONFIRMED",
      timeAnchor: -25,
      pickupOffset: 10
    },
    {
      bookingCode: "BK-MRR-1012",
      memberIndex: 1,
      carIndex: 15,
      pickupLocationIndex: 1,
      dropoffLocationIndex: 1,
      totalDays: 3,
      oneWay: false,
      rateType: "DAILY",
      rateAmount: 160.00,
      totalPrice: 480.00,
      depositAmount: 1600.00,
      customerNameSnapshot: "Sarah Connor",
      customerEmailSnapshot: "sarah.connor@sky.net",
      customerPhoneSnapshot: "0602345678",
      customerMessage: "Excited to try the Tesla.",
      adminNotes: "Ensure fully charged before pickup.",
      status: "CONFIRMED",
      timeAnchor: -30,
      pickupOffset: 15
    },
    {
      bookingCode: "BK-MRR-1013",
      memberIndex: 2,
      carIndex: 16,
      pickupLocationIndex: 2,
      dropoffLocationIndex: 2,
      totalDays: 7,
      oneWay: false,
      rateType: "WEEKLY",
      rateAmount: 540.00,
      totalPrice: 540.00,
      depositAmount: 800.00,
      customerNameSnapshot: "Tony Stark",
      customerEmailSnapshot: "tony@starkindustries.com",
      customerPhoneSnapshot: "0603456789",
      customerMessage: "Family vacation.",
      adminNotes: "Minivan prepared.",
      status: "PENDING",
      timeAnchor: -2,
      pickupOffset: 20
    },
    {
      bookingCode: "BK-MRR-1014",
      memberIndex: 3,
      carIndex: 17,
      pickupLocationIndex: 3,
      dropoffLocationIndex: 3,
      totalDays: 5,
      oneWay: false,
      rateType: "DAILY",
      rateAmount: 85.00,
      totalPrice: 425.00,
      depositAmount: 750.00,
      customerNameSnapshot: "Bruce Wayne",
      customerEmailSnapshot: "bruce@wayneenterprises.com",
      customerPhoneSnapshot: "0604567890",
      customerMessage: "Group trip.",
      adminNotes: "Awaiting payment confirmation.",
      status: "PENDING",
      timeAnchor: -3,
      pickupOffset: 25
    },
    {
      bookingCode: "BK-MRR-1015",
      memberIndex: 5,
      carIndex: 19,
      pickupLocationIndex: 4,
      dropoffLocationIndex: 4,
      totalDays: 14,
      oneWay: false,
      rateType: "WEEKLY",
      rateAmount: 450.00,
      totalPrice: 900.00,
      depositAmount: 700.00,
      customerNameSnapshot: "Nick Fury",
      customerEmailSnapshot: "fury@shield.gov",
      customerPhoneSnapshot: "0606789012",
      customerMessage: "Team transport.",
      adminNotes: "Pending ID verification.",
      status: "PENDING",
      timeAnchor: -4,
      pickupOffset: 30
    },
    {
      bookingCode: "BK-MRR-1016",
      memberIndex: 0,
      carIndex: 20,
      pickupLocationIndex: 5,
      dropoffLocationIndex: 5,
      totalDays: 6,
      oneWay: false,
      rateType: "DAILY",
      rateAmount: 120.00,
      totalPrice: 720.00,
      depositAmount: 1200.00,
      customerNameSnapshot: "Jason Bourne",
      customerEmailSnapshot: "jason.bourne@treadstone.com",
      customerPhoneSnapshot: "0601234567",
      customerMessage: "Desert trip planned.",
      adminNotes: "Off-road insurance pitched.",
      status: "PENDING",
      timeAnchor: -5,
      pickupOffset: 35
    },
    {
      bookingCode: "BK-MRR-1017",
      memberIndex: 1,
      carIndex: 21,
      pickupLocationIndex: 6,
      dropoffLocationIndex: 6,
      totalDays: 3,
      oneWay: false,
      rateType: "DAILY",
      rateAmount: 110.00,
      totalPrice: 330.00,
      depositAmount: 1100.00,
      customerNameSnapshot: "Sarah Connor",
      customerEmailSnapshot: "sarah.connor@sky.net",
      customerPhoneSnapshot: "0602345678",
      customerMessage: "Need a Jeep for off-roading.",
      adminNotes: "Customer cancelled due to change of plans.",
      status: "CANCELLED",
      timeAnchor: -20,
      pickupOffset: -10
    },
    {
      bookingCode: "BK-MRR-1018",
      memberIndex: 2,
      carIndex: 23,
      pickupLocationIndex: 7,
      dropoffLocationIndex: 7,
      totalDays: 30,
      oneWay: false,
      rateType: "MONTHLY",
      rateAmount: 3000.00,
      totalPrice: 3000.00,
      depositAmount: 1500.00,
      customerNameSnapshot: "Tony Stark",
      customerEmailSnapshot: "tony@starkindustries.com",
      customerPhoneSnapshot: "0603456789",
      customerMessage: "Need the biggest SUV.",
      adminNotes: "Cancelled by customer.",
      status: "CANCELLED",
      timeAnchor: -35,
      pickupOffset: -5
    },
    {
      bookingCode: "BK-MRR-1019",
      memberIndex: 3,
      carIndex: 0,
      pickupLocationIndex: 8,
      dropoffLocationIndex: 8,
      totalDays: 2,
      oneWay: false,
      rateType: "DAILY",
      rateAmount: 35.00,
      totalPrice: 70.00,
      depositAmount: 300.00,
      customerNameSnapshot: "Bruce Wayne",
      customerEmailSnapshot: "bruce@wayneenterprises.com",
      customerPhoneSnapshot: "0604567890",
      customerMessage: "Quick city run.",
      adminNotes: "No show.",
      status: "CANCELLED",
      timeAnchor: -50,
      pickupOffset: -48
    },
    {
      bookingCode: "BK-MRR-1020",
      memberIndex: 5,
      carIndex: 1,
      pickupLocationIndex: 9,
      dropoffLocationIndex: 9,
      totalDays: 7,
      oneWay: false,
      rateType: "WEEKLY",
      rateAmount: 240.00,
      totalPrice: 240.00,
      depositAmount: 350.00,
      customerNameSnapshot: "Nick Fury",
      customerEmailSnapshot: "fury@shield.gov",
      customerPhoneSnapshot: "0606789012",
      customerMessage: "Weekly rental.",
      adminNotes: "Payment failed, cancelled.",
      status: "CANCELLED",
      timeAnchor: -15,
      pickupOffset: 5
    }
  ];

  modelIdMap["booking"] = new Map<number, string>();

  for (let i = 0; i < bookingData.length; i++) {
    const data = bookingData[i];
    const memberId = modelIdMap["member"].get(data.memberIndex);
    const carId = modelIdMap["car"].get(data.carIndex);
    const pickupLocationId = modelIdMap["location"].get(data.pickupLocationIndex);
    const dropoffLocationId = modelIdMap["location"].get(data.dropoffLocationIndex);

    if (memberId && carId && pickupLocationId && dropoffLocationId) {
      const anchor = addDays(now, data.timeAnchor);
      const pickupDate = addDays(anchor, data.pickupOffset);
      const returnDate = addDays(pickupDate, data.totalDays);

      const record = await prisma.booking.create({
        data: {
          bookingCode: data.bookingCode,
          memberId: memberId,
          carId: carId,
          pickupLocationId: pickupLocationId,
          dropoffLocationId: dropoffLocationId,
          pickupDate: pickupDate,
          returnDate: returnDate,
          totalDays: data.totalDays,
          oneWay: data.oneWay,
          rateType: data.rateType as any,
          rateAmount: data.rateAmount,
          totalPrice: data.totalPrice,
          depositAmount: data.depositAmount,
          customerNameSnapshot: data.customerNameSnapshot,
          customerEmailSnapshot: data.customerEmailSnapshot,
          customerPhoneSnapshot: data.customerPhoneSnapshot,
          customerMessage: data.customerMessage,
          adminNotes: data.adminNotes,
          status: data.status as any,
          createdAt: anchor,
          updatedAt: addDays(anchor, 1)
        }
      });

      modelIdMap["booking"].set(i, record.id);
    }
  }
}
// === Seed Functions End ===

async function runSeedStep(stepName, fn) {
  try {
    await fn();
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error(`[SEED_STEP_FAILED] ${stepName}`);
    throw err;
  }
}

async function main() {
  // Delete all data once in reverse topology order before inserts.
  await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 0');
  try {
    await prisma.carimage.deleteMany();
    await prisma.booking.deleteMany();
    await prisma.car.deleteMany();
    await prisma.member.deleteMany();
    await prisma.carcategory.deleteMany();
    await prisma.location.deleteMany();
    await prisma.service.deleteMany();
    await prisma.faq.deleteMany();
    await prisma.testimonial.deleteMany();
    await prisma.article.deleteMany();
    await prisma.contactinquiry.deleteMany();
  } finally {
    await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 1');
  }

  await runSeedStep('seedmember', () => seedmember(prisma, modelIdMap));
  await runSeedStep('seedcarcategory', () => seedcarcategory(prisma, modelIdMap));
  await runSeedStep('seedlocation', () => seedlocation(prisma, modelIdMap));
  await runSeedStep('seedservice', () => seedservice(prisma, modelIdMap));
  await runSeedStep('seedfaq', () => seedfaq(prisma, modelIdMap));
  await runSeedStep('seedtestimonial', () => seedtestimonial(prisma, modelIdMap));
  await runSeedStep('seedarticle', () => seedarticle(prisma, modelIdMap));
  await runSeedStep('seedcontactinquiry', () => seedcontactinquiry(prisma, modelIdMap));
  await runSeedStep('seedcar', () => seedcar(prisma, modelIdMap));
  await runSeedStep('seedcarimage', () => seedcarimage(prisma, modelIdMap));
  await runSeedStep('seedbooking', () => seedbooking(prisma, modelIdMap));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });