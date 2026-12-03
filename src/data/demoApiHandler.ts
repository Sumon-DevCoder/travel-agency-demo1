/* eslint-disable @typescript-eslint/no-explicit-any */
import { bannerMockData } from "./banner";
import { companyInfo } from "./company";
import { policyMockData } from "./policy";

const now = new Date().toISOString();

const demoJobCategories = [
  {
    _id: "jc-1",
    name: "Hospitality & Tourism",
    slug: "hospitality-tourism",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "jc-2",
    name: "Construction & Engineering",
    slug: "construction-engineering",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "jc-3",
    name: "Healthcare & Nursing",
    slug: "healthcare-nursing",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "jc-4",
    name: "IT & Software",
    slug: "it-software",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "jc-5",
    name: "Logistics & Driving",
    slug: "logistics-driving",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "jc-6",
    name: "Manufacturing & Factory",
    slug: "manufacturing-factory",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "jc-7",
    name: "Agriculture & Farming",
    slug: "agriculture-farming",
    image:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "jc-8",
    name: "Facility & Housekeeping",
    slug: "facility-housekeeping",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
];

const demoJobs = [
  {
    _id: "job-1",
    code: "GX-UAE-101",
    title: "5-Star Hotel Front Desk & Guest Relations",
    experience: "1-2 Years",
    location: "Dubai, UAE",
    postedDate: "2026-11-20T00:00:00.000Z",
    jobType: "Full Time",
    industry: "Hospitality & Tourism",
    contractLength: "2 Years",
    vacancy: 15,
    basicSalary: "2,200 - 2,800",
    currency: "AED",
    description:
      "Join a leading 5-star hospitality group in Dubai with accommodation, meals, and legal work visa provided.",
    knowledgeQualification: [
      "Good communication skills in English",
      "Prior hospitality or customer service experience",
    ],
    rolesResponsibilities: [
      "Welcome and assist international guests",
      "Coordinate bookings and concierge requests",
    ],
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "job-2",
    code: "GX-QAT-102",
    title: "Electrical Technician (Commercial Projects)",
    experience: "2-3 Years",
    location: "Doha, Qatar",
    postedDate: "2026-11-18T00:00:00.000Z",
    jobType: "Worker",
    industry: "Construction & Engineering",
    contractLength: "2 Years",
    vacancy: 25,
    basicSalary: "1,800 - 2,400",
    currency: "QAR",
    description:
      "Experienced electrical technicians needed for commercial infrastructure projects in Doha.",
    knowledgeQualification: [
      "Trade certification in electrical work",
      "Minimum 2 years hands-on experience",
    ],
    rolesResponsibilities: [
      "Install and maintain electrical systems",
      "Follow international workplace safety standards",
    ],
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "job-3",
    code: "GX-MYS-103",
    title: "Registered Nurse & Caregiver",
    experience: "2+ Years",
    location: "Kuala Lumpur, Malaysia",
    postedDate: "2026-11-15T00:00:00.000Z",
    jobType: "Staff",
    industry: "Healthcare & Nursing",
    contractLength: "3 Years",
    vacancy: 10,
    basicSalary: "3,500 - 4,500",
    currency: "MYR",
    description:
      "Reputable healthcare center in Kuala Lumpur hiring qualified nurses with full work permit sponsorship.",
    knowledgeQualification: [
      "Diploma or BSc in Nursing",
      "Compassionate patient care skills",
    ],
    rolesResponsibilities: [
      "Provide daily nursing care and patient monitoring",
      "Coordinate with medical staff and maintain records",
    ],
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "job-4",
    code: "GX-SGP-104",
    title: "Warehouse & Logistics Coordinator",
    experience: "1-3 Years",
    location: "Singapore",
    postedDate: "2026-11-12T00:00:00.000Z",
    jobType: "Full Time",
    industry: "Logistics & Driving",
    contractLength: "2 Years",
    vacancy: 12,
    basicSalary: "2,000 - 2,600",
    currency: "SGD",
    description:
      "Fast-growing logistics hub in Singapore seeking organized coordinators with legal S-Pass/Work Permit processing.",
    knowledgeQualification: [
      "Basic computer & inventory software knowledge",
      "Strong attention to detail",
    ],
    rolesResponsibilities: [
      "Manage incoming and outgoing shipments",
      "Maintain accurate stock documentation",
    ],
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "job-5",
    code: "GX-KSA-105",
    title: "HVAC & Mechanical Supervisor",
    experience: "3-5 Years",
    location: "Riyadh, Saudi Arabia",
    postedDate: "2026-11-10T00:00:00.000Z",
    jobType: "Staff",
    industry: "Construction & Engineering",
    contractLength: "2 Years",
    vacancy: 8,
    basicSalary: "3,200 - 4,000",
    currency: "SAR",
    description:
      "Supervise HVAC installation and maintenance teams across major commercial towers in Riyadh.",
    knowledgeQualification: [
      "Diploma in Mechanical / HVAC Engineering",
      "Team supervision experience",
    ],
    rolesResponsibilities: [
      "Oversee daily HVAC maintenance schedules",
      "Ensure quality compliance and safety protocols",
    ],
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "job-6",
    code: "GX-EUR-106",
    title: "Factory Production Operator",
    experience: "0-2 Years",
    location: "Warsaw, Poland",
    postedDate: "2026-11-08T00:00:00.000Z",
    jobType: "Worker",
    industry: "Manufacturing & Factory",
    contractLength: "2 Years",
    vacancy: 20,
    basicSalary: "1,100 - 1,400",
    currency: "EUR",
    description:
      "European manufacturing plant offering legal work permit, accommodation support, and overtime benefits.",
    knowledgeQualification: [
      "Physically fit and willing to work in shifts",
      "Basic English communication",
    ],
    rolesResponsibilities: [
      "Operate automated assembly and packaging lines",
      "Perform routine quality checks",
    ],
    createdAt: now,
    updatedAt: now,
  },
];

const demoGalleryCategories = [
  {
    _id: "gcat-1",
    name: "International Tours",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "gcat-2",
    name: "Client Departures & Visas",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
];

const demoGallerySubCategories = [
  {
    _id: "gsub-1",
    categoryId: "gcat-1",
    name: "Dubai & Middle East",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "gsub-2",
    categoryId: "gcat-1",
    name: "Maldives & Islands",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "gsub-3",
    categoryId: "gcat-2",
    name: "Happy Travelers",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
];

const demoGalleryImages = [
  {
    _id: "gimg-1",
    subCategoryId: "gsub-1",
    url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
    altText: "Dubai Skyline Tour",
    createdAt: now,
  },
  {
    _id: "gimg-2",
    subCategoryId: "gsub-2",
    url: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80",
    altText: "Maldives Luxury Resort",
    createdAt: now,
  },
  {
    _id: "gimg-3",
    subCategoryId: "gsub-1",
    url: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80",
    altText: "Southeast Asia Cruise",
    createdAt: now,
  },
  {
    _id: "gimg-4",
    subCategoryId: "gsub-3",
    url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80",
    altText: "Swiss Alps Group Tour",
    createdAt: now,
  },
  {
    _id: "gimg-5",
    subCategoryId: "gsub-2",
    url: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=80",
    altText: "Istanbul Heritage Trip",
    createdAt: now,
  },
  {
    _id: "gimg-6",
    subCategoryId: "gsub-3",
    url: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80",
    altText: "International Travel Assistance",
    createdAt: now,
  },
];

const demoPartnerCompanies = [
  {
    _id: "pc-1",
    name: "GrowX",
    logo: "/logo/logo.png",
    alt: "GrowX",
    isActive: true,
    order: 1,
  },
  {
    _id: "pc-2",
    name: "Emirates Hospitality",
    logo: "https://ui-avatars.com/api/?name=EH&size=200&background=1d4ed8&color=fff&bold=true",
    alt: "Emirates Hospitality",
    isActive: true,
    order: 2,
  },
  {
    _id: "pc-3",
    name: "Gulf Aviation Group",
    logo: "https://ui-avatars.com/api/?name=GA&size=200&background=0f766e&color=fff&bold=true",
    alt: "Gulf Aviation Group",
    isActive: true,
    order: 3,
  },
  {
    _id: "pc-4",
    name: "Asia Pacific Resorts",
    logo: "https://ui-avatars.com/api/?name=AP&size=200&background=7c3aed&color=fff&bold=true",
    alt: "Asia Pacific Resorts",
    isActive: true,
    order: 4,
  },
  {
    _id: "pc-5",
    name: "EuroTech Staffing",
    logo: "https://ui-avatars.com/api/?name=ET&size=200&background=0369a1&color=fff&bold=true",
    alt: "EuroTech Staffing",
    isActive: true,
    order: 5,
  },
  {
    _id: "pc-6",
    name: "Skyline Global Tours",
    logo: "https://ui-avatars.com/api/?name=SG&size=200&background=b45309&color=fff&bold=true",
    alt: "Skyline Global Tours",
    isActive: true,
    order: 6,
  },
  {
    _id: "pc-7",
    name: "MedCare International",
    logo: "https://ui-avatars.com/api/?name=MC&size=200&background=be123c&color=fff&bold=true",
    alt: "MedCare International",
    isActive: true,
    order: 7,
  },
  {
    _id: "pc-8",
    name: "Apex Logistics Hub",
    logo: "https://ui-avatars.com/api/?name=AL&size=200&background=15803d&color=fff&bold=true",
    alt: "Apex Logistics Hub",
    isActive: true,
    order: 8,
  },
];

const demoReviews = [
  {
    _id: "rev-1",
    userName: "Tariqul Islam",
    userProfileImg:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    designation: "Dubai Tour & Visa Client",
    rating: 5,
    comment:
      "GrowX handled our entire Dubai family tour and visa processing seamlessly. Transparent pricing, great hotel choices, and 24/7 support throughout the trip!",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "rev-2",
    userName: "Nusrat Jahan",
    userProfileImg:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    designation: "Maldives Honeymoon Package",
    rating: 5,
    comment:
      "Everything from airport transfers to the water villa booking was perfectly organized by GrowX. Highly recommended for stress-free international travel!",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "rev-3",
    userName: "Mahmudul Hasan",
    userProfileImg:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    designation: "Overseas Employment Placement",
    rating: 5,
    comment:
      "Completely legal and transparent work permit guidance. The GrowX team supported me at every step from documentation to departure.",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "rev-4",
    userName: "Farhana Akter",
    userProfileImg:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    designation: "Thailand Group Tour",
    rating: 5,
    comment:
      "Best travel agency experience! Our Bangkok & Phuket itinerary was well-paced, affordable, and guided by friendly professionals.",
    createdAt: now,
    updatedAt: now,
  },
];

const demoFaqs = [
  {
    _id: "faq-1",
    question: "How can I book a tour package or apply for a visa with GrowX?",
    answer:
      "You can browse our tour packages or visa services directly on the website, submit an inquiry form, or contact us directly via WhatsApp or phone at +8801611-486480.",
    isActive: true,
    order: 1,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "faq-2",
    question: "Do you provide customized tour itineraries for families and corporate groups?",
    answer:
      "Yes! We design 100% tailored itineraries based on your preferred destinations, travel dates, hotel category, and budget.",
    isActive: true,
    order: 2,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "faq-3",
    question: "What documents are generally required for international visa processing?",
    answer:
      "Typically a valid passport (minimum 6 months validity), recent passport-size photographs, bank statements, and occupation proof. Requirements vary by destination country and our consultants guide you step-by-step.",
    isActive: true,
    order: 3,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "faq-4",
    question: "Where is the GrowX corporate office located?",
    answer:
      "Our corporate office is located at Flat-6/E & F, House 398, Cityport Building, Ashkona, Dakshinkhan, Dhaka-1230, Bangladesh. You can also reach us via email at connect.growx@gmail.com.",
    isActive: true,
    order: 4,
    createdAt: now,
    updatedAt: now,
  },
];

const demoCountries = [
  {
    _id: "cnt-1",
    name: "United Arab Emirates",
    imageUrl:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    isTop: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "cnt-2",
    name: "Maldives",
    imageUrl:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    isTop: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "cnt-3",
    name: "Thailand",
    imageUrl:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80",
    isTop: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "cnt-4",
    name: "Malaysia",
    imageUrl:
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=800&q=80",
    isTop: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "cnt-5",
    name: "Turkey",
    imageUrl:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80",
    isTop: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "cnt-6",
    name: "Singapore",
    imageUrl:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80",
    isTop: true,
    createdAt: now,
    updatedAt: now,
  },
];

const demoTourCategories = [
  {
    _id: "tcat-1",
    category_name: "International Tours",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    description: "Curated international holiday packages",
    isActive: true,
  },
  {
    _id: "tcat-2",
    category_name: "Honeymoon Specials",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    description: "Romantic luxury escapes for couples",
    isActive: true,
  },
  {
    _id: "tcat-3",
    category_name: "Combo Packages",
    img: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80",
    description: "Multi-country adventure packages",
    isActive: true,
  },
];

const demoTours = [
  {
    _id: "tour-1",
    code: "GX-DXB-01",
    title: "Dubai Luxury 5 Days / 4 Nights Escape",
    destination: demoCountries[0],
    duration: { days: 5, nights: 4 },
    category: demoTourCategories[0],
    tags: ["Dubai", "Luxury", "Desert Safari", "Family"],
    highlights: [
      "Burj Khalifa At The Top visit",
      "Premium Desert Safari with BBQ Dinner",
      "Dubai Marina Dhow Cruise",
      "4-Star Hotel with daily breakfast",
    ],
    inclusion: [
      "4 Nights Hotel Accommodation",
      "Daily Buffet Breakfast",
      "Return Airport Transfers",
      "City Tour & Desert Safari",
    ],
    exclusion: ["International Airfare", "Personal Expenses", "Visa Fee"],
    coverImageUrl:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1000&q=80",
    ],
    basePrice: 68500,
    bookingFeePercentage: 20,
    offer: { isActive: true, discountType: "flat", flatDiscount: 5000, label: "Hot Deal" },
    itinerary: [
      {
        dayNo: 1,
        title: "Arrival in Dubai & Marina Cruise",
        blocks: [{ type: "TRANSFER", title: "Airport Pickup & Hotel Check-in" }],
      },
      {
        dayNo: 2,
        title: "Dubai City Tour & Burj Khalifa",
        blocks: [{ type: "SIGHTSEEING", title: "Full-day Guided City Tour" }],
      },
    ],
    status: "PUBLISHED",
    publishedAt: now,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "tour-2",
    code: "GX-MLV-02",
    title: "Maldives Island Paradise 4 Days / 3 Nights",
    destination: demoCountries[1],
    duration: { days: 4, nights: 3 },
    category: demoTourCategories[1],
    tags: ["Maldives", "Honeymoon", "Beach", "Resort"],
    highlights: [
      "Beachfront Resort Stay",
      "Speedboat Airport Transfers",
      "Snorkeling & Sunset Cruise",
    ],
    inclusion: ["3 Nights Resort Stay", "Breakfast & Dinner", "Speedboat Transfers"],
    exclusion: ["Airfare", "Water Sports Add-ons"],
    coverImageUrl:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80",
    ],
    basePrice: 82000,
    bookingFeePercentage: 25,
    itinerary: [
      {
        dayNo: 1,
        title: "Arrival in Male & Resort Transfer",
        blocks: [{ type: "TRANSFER", title: "Speedboat transfer to island resort" }],
      },
    ],
    status: "PUBLISHED",
    publishedAt: now,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "tour-3",
    code: "GX-THM-03",
    title: "Bangkok & Pattaya 5 Days / 4 Nights",
    destination: demoCountries[2],
    duration: { days: 5, nights: 4 },
    category: demoTourCategories[2],
    tags: ["Thailand", "Bangkok", "Pattaya", "Coral Island"],
    highlights: [
      "Coral Island Speedboat Tour with Lunch",
      "Bangkok Temple & Shopping Tour",
      "Chao Phraya River Cruise",
    ],
    inclusion: ["4 Nights 4-Star Hotel", "Daily Breakfast", "All Transfers & Tours"],
    exclusion: ["Airfare", "Visa Fee"],
    coverImageUrl:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1000&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1000&q=80",
    ],
    basePrice: 44500,
    bookingFeePercentage: 20,
    offer: { isActive: true, discountType: "percentage", discountPercentage: 10, label: "10% OFF" },
    itinerary: [
      {
        dayNo: 1,
        title: "Arrival in Bangkok & Transfer to Pattaya",
        blocks: [{ type: "TRANSFER", title: "Private AC Transfer" }],
      },
    ],
    status: "PUBLISHED",
    publishedAt: now,
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "tour-4",
    code: "GX-TRK-04",
    title: "Istanbul & Cappadocia 7 Days / 6 Nights",
    destination: demoCountries[4],
    duration: { days: 7, nights: 6 },
    category: demoTourCategories[0],
    tags: ["Turkey", "Istanbul", "Cappadocia", "Culture"],
    highlights: [
      "Bosphorus Cruise & Hagia Sophia",
      "Cappadocia Hot Air Balloon Sunrise",
      "Domestic Flight Included",
    ],
    inclusion: ["6 Nights Boutique Hotels", "Daily Breakfast", "Guided Excursions"],
    exclusion: ["International Airfare", "Visa Fee"],
    coverImageUrl:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1000&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1000&q=80",
    ],
    basePrice: 118000,
    bookingFeePercentage: 25,
    itinerary: [
      {
        dayNo: 1,
        title: "Welcome to Istanbul",
        blocks: [{ type: "TRANSFER", title: "Airport Pickup & Check-in" }],
      },
    ],
    status: "PUBLISHED",
    publishedAt: now,
    createdAt: now,
    updatedAt: now,
  },
];

const demoVisaTypes = [
  { _id: "vt-1", name: "Tourist Visa", isActive: true },
  { _id: "vt-2", name: "Business Visa", isActive: true },
  { _id: "vt-3", name: "Work Permit Visa", isActive: true },
];

const demoVisas = [
  {
    _id: "visa-1",
    countryName: "United Arab Emirates",
    visaTypes: ["Tourist Visa", "Business Visa"],
    processingFee: 14500,
    processing_time: "3-5 Working Days",
    isActive: true,
    required_document:
      "<ul><li>Valid Passport (6+ months validity)</li><li>Recent white-background photo</li><li>National ID / Birth Certificate copy</li></ul>",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "visa-2",
    countryName: "Thailand",
    visaTypes: ["Tourist Visa", "Business Visa"],
    processingFee: 6500,
    processing_time: "5-7 Working Days",
    isActive: true,
    required_document:
      "<ul><li>Valid Passport (6+ months validity)</li><li>Last 6 months Bank Statement & Solvency</li><li>NOC / Trade License</li></ul>",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "visa-3",
    countryName: "Malaysia",
    visaTypes: ["Tourist Visa", "Work Permit Visa"],
    processingFee: 5800,
    processing_time: "3-5 Working Days",
    isActive: true,
    required_document:
      "<ul><li>Valid Passport</li><li>2 Passport-size photos</li><li>Bank Statement (6 months)</li></ul>",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "visa-4",
    countryName: "Singapore",
    visaTypes: ["Tourist Visa", "Business Visa"],
    processingFee: 7500,
    processing_time: "5-7 Working Days",
    isActive: true,
    required_document:
      "<ul><li>Valid Passport</li><li>Letter of Introduction (LOI)</li><li>Bank Statement & Employment Proof</li></ul>",
    createdAt: now,
    updatedAt: now,
  },
];

export const demoBlogs = [
  {
    _id: "blog-1",
    title: "Top 10 Must-Visit Destinations in 2026",
    category: { _id: "bcat-1", name: "Travel Guides" },
    coverImage:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
    content:
      "<p>From the futuristic skyline of Dubai to the tranquil turquoise lagoons of the Maldives, discover the top destinations curated by GrowX travel experts for your next unforgettable vacation.</p>",
    tags: ["travel", "dubai", "maldives", "destinations"],
    readTime: "5 min read",
    status: "published",
    images: [],
    createdAt: now,
    updatedAt: now,
    __v: 0,
  },
  {
    _id: "blog-2",
    title: "Complete Guide to Hassle-Free Visa Applications",
    category: { _id: "bcat-2", name: "Visa Tips" },
    coverImage:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
    content:
      "<p>Preparing your documents properly is the key to a smooth visa approval. Here is our step-by-step checklist covering passport validity, bank solvency, travel itineraries, and common mistakes to avoid.</p>",
    tags: ["visa", "guide", "documentation"],
    readTime: "6 min read",
    status: "published",
    images: [],
    createdAt: now,
    updatedAt: now,
    __v: 0,
  },
  {
    _id: "blog-3",
    title: "Planning a Luxury Maldives Trip on a Smart Budget",
    category: { _id: "bcat-1", name: "Travel Guides" },
    coverImage:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80",
    content:
      "<p>Experience world-class beaches, snorkeling, and sunset cruises in the Maldives without overspending. Learn the best months to visit and how combo packages save up to 30%.</p>",
    tags: ["maldives", "budget", "honeymoon"],
    readTime: "4 min read",
    status: "published",
    images: [],
    createdAt: now,
    updatedAt: now,
    __v: 0,
  },
];

const demoBlogCategories = [
  { _id: "bcat-1", name: "Travel Guides" },
  { _id: "bcat-2", name: "Visa Tips" },
  { _id: "bcat-3", name: "Overseas Careers" },
];

const demoTeams = [
  {
    _id: "team-1",
    name: "Jannatul Ferdous",
    designation: "Asst. Manager – Digital Marketing & HR",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "team-2",
    name: "Sumon Ahmed",
    designation: "Lead Developer & Technical Architect",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "team-3",
    name: "Rafiqul Islam",
    designation: "Senior Visa & Travel Consultant",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "team-4",
    name: "Sadia Rahman",
    designation: "Tour Operations Specialist",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    createdAt: now,
    updatedAt: now,
  },
];

const demoLeadership = [
  {
    _id: "lead-1",
    name: "Jannatul Ferdous",
    designation: "Asst. Manager – Digital Marketing & HR, GrowX",
    quote:
      "At GrowX, we combine modern technology with trusted travel and overseas recruitment expertise to deliver transparent, reliable, and seamless experiences for every client.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    imageAlt: "GrowX Leadership",
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
];

const demoAuthorizations = [
  {
    _id: "auth-1",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "auth-2",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "auth-3",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
  {
    _id: "auth-4",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    createdAt: now,
    updatedAt: now,
  },
];

function paginate<T>(items: T[], searchParams: URLSearchParams) {
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.max(1, Number(searchParams.get("limit") || items.length || 10));
  const start = (page - 1) * limit;
  const paged = items.slice(start, start + limit);
  const totalPages = Math.max(1, Math.ceil(items.length / limit));
  return {
    data: paged,
    pagination: {
      page,
      limit,
      total: items.length,
      pages: totalPages,
      totalPages,
    },
  };
}

export function handleDemoApiRequest(args: any): { data: any } {
  const rawUrl = typeof args === "string" ? args : args?.url || "";
  const method = (typeof args === "string" ? "GET" : args?.method || "GET").toUpperCase();
  const [pathOnly = "", queryString = ""] = rawUrl.split("?");
  const path = pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
  const searchParams = new URLSearchParams(queryString);

  if (typeof args === "object" && args?.params) {
    Object.entries(args.params).forEach(([k, v]) => {
      if (v !== undefined && v !== null) searchParams.set(k, String(v));
    });
  }

  // Handle write operations smoothly in Demo Mode
  if (method !== "GET") {
    return {
      data: {
        success: true,
        message: "Action completed successfully (Demo Mode)",
        data: { _id: `demo-${Date.now()}`, ...(typeof args === "object" ? args.body : {}) },
      },
    };
  }

  // Company Info & Images
  if (path.startsWith("/company-info")) {
    return {
      data: {
        success: true,
        message: "Company info retrieved",
        data: [companyInfo],
      },
    };
  }

  if (path.startsWith("/company-images")) {
    return {
      data: {
        success: true,
        message: "Company images retrieved",
        data: [
          {
            _id: "cimg-1",
            affiliation: [],
            paymentAccept: ["Visa", "Mastercard", "bKash"],
          },
        ],
      },
    };
  }

  // Banners
  if (path.startsWith("/banners")) {
    return {
      data: {
        success: true,
        message: "Banners retrieved",
        data: bannerMockData.map((b) => ({ ...b, isActive: true })),
      },
    };
  }

  // Job Categories
  if (path.startsWith("/job-categories")) {
    const paged = paginate(demoJobCategories, searchParams);
    return {
      data: {
        success: true,
        message: "Job categories retrieved",
        ...paged,
      },
    };
  }

  // Jobs & Filters
  if (path === "/jobs/locations") {
    const counts = Object.entries(
      demoJobs.reduce<Record<string, number>>((acc, j) => {
        acc[j.location] = (acc[j.location] || 0) + 1;
        return acc;
      }, {})
    ).map(([location, count]) => ({ location, count }));
    return { data: { success: true, message: "OK", data: counts } };
  }
  if (path === "/jobs/job-types") {
    const counts = Object.entries(
      demoJobs.reduce<Record<string, number>>((acc, j) => {
        acc[j.jobType] = (acc[j.jobType] || 0) + 1;
        return acc;
      }, {})
    ).map(([jobType, count]) => ({ jobType, count }));
    return { data: { success: true, message: "OK", data: counts } };
  }
  if (path === "/jobs/industries") {
    const counts = Object.entries(
      demoJobs.reduce<Record<string, number>>((acc, j) => {
        acc[j.industry] = (acc[j.industry] || 0) + 1;
        return acc;
      }, {})
    ).map(([industry, count]) => ({ industry, count }));
    return { data: { success: true, message: "OK", data: counts } };
  }
  if (path === "/jobs/contract-lengths") {
    const counts = Object.entries(
      demoJobs.reduce<Record<string, number>>((acc, j) => {
        acc[j.contractLength] = (acc[j.contractLength] || 0) + 1;
        return acc;
      }, {})
    ).map(([contractLength, count]) => ({ contractLength, count }));
    return { data: { success: true, message: "OK", data: counts } };
  }
  if (path === "/jobs/experiences") {
    const counts = Object.entries(
      demoJobs.reduce<Record<string, number>>((acc, j) => {
        acc[j.experience] = (acc[j.experience] || 0) + 1;
        return acc;
      }, {})
    ).map(([experience, count]) => ({ experience, count }));
    return { data: { success: true, message: "OK", data: counts } };
  }
  if (path.startsWith("/jobs/")) {
    const id = path.replace("/jobs/", "");
    const found = demoJobs.find((j) => j._id === id) || demoJobs[0];
    return { data: { success: true, message: "Job retrieved", data: found } };
  }
  if (path === "/jobs") {
    const search = (searchParams.get("search") || "").toLowerCase();
    const industry = (searchParams.get("industry") || "").toLowerCase();
    const location = (searchParams.get("location") || "").toLowerCase();
    const jobType = (searchParams.get("jobType") || "").toLowerCase();

    const filtered = demoJobs.filter((j) => {
      if (
        search &&
        !`${j.title} ${j.location} ${j.industry} ${j.code}`
          .toLowerCase()
          .includes(search)
      ) {
        return false;
      }
      if (industry && !j.industry.toLowerCase().includes(industry)) return false;
      if (location && !j.location.toLowerCase().includes(location)) return false;
      if (jobType && j.jobType.toLowerCase() !== jobType) return false;
      return true;
    });
    const paged = paginate(filtered, searchParams);
    return { data: { success: true, message: "Jobs retrieved", ...paged } };
  }

  // Gallery
  if (path.startsWith("/gallery/categories")) {
    return {
      data: {
        success: true,
        message: "Gallery categories retrieved",
        data: demoGalleryCategories,
      },
    };
  }
  if (path.startsWith("/gallery/subcategories/category/")) {
    const categoryId = path.split("/").pop();
    return {
      data: {
        success: true,
        message: "Subcategories retrieved",
        data: demoGallerySubCategories.filter((s) => s.categoryId === categoryId),
      },
    };
  }
  if (path.startsWith("/gallery/subcategories")) {
    const paged = paginate(demoGallerySubCategories, searchParams);
    return { data: { success: true, message: "Subcategories retrieved", ...paged } };
  }
  if (path.startsWith("/gallery/images/subcategory/")) {
    const subCategoryId = path.split("/").pop();
    return {
      data: {
        success: true,
        message: "Images retrieved",
        data: demoGalleryImages.filter((img) => img.subCategoryId === subCategoryId),
      },
    };
  }
  if (path.startsWith("/gallery/images")) {
    const paged = paginate(demoGalleryImages, searchParams);
    return { data: { success: true, message: "Images retrieved", ...paged } };
  }

  // Partner Companies
  if (path.startsWith("/partner-companies")) {
    return {
      data: {
        success: true,
        message: "Partner companies retrieved",
        data: demoPartnerCompanies,
      },
    };
  }

  // Reviews
  if (path.startsWith("/reviews/get-single/")) {
    const id = path.split("/").pop();
    const found = demoReviews.find((r) => r._id === id) || demoReviews[0];
    return { data: { success: true, message: "Review retrieved", data: found } };
  }
  if (path.startsWith("/reviews")) {
    const paged = paginate(demoReviews, searchParams);
    return { data: { success: true, message: "Reviews retrieved", ...paged } };
  }

  // FAQs
  if (path.startsWith("/faqs")) {
    return {
      data: {
        success: true,
        message: "FAQs retrieved",
        data: demoFaqs,
      },
    };
  }

  // Countries
  if (path.startsWith("/countries/")) {
    const seg = path.replace("/countries/", "");
    if (["popular", "with-tours", "with-visas", "search"].includes(seg)) {
      return { data: { success: true, message: "Countries retrieved", data: demoCountries } };
    }
    const found = demoCountries.find((c) => c._id === seg) || demoCountries[0];
    return { data: { success: true, message: "Country retrieved", data: found } };
  }
  if (path === "/countries") {
    const paged = paginate(demoCountries, searchParams);
    return { data: { success: true, message: "Countries retrieved", ...paged } };
  }

  // Tour Categories
  if (path.startsWith("/tour-categories")) {
    return {
      data: {
        success: true,
        message: "Tour categories retrieved",
        data: demoTourCategories,
      },
    };
  }

  // Tours & Packages
  if (path.startsWith("/tours/country/")) {
    const countryId = path.split("/").pop();
    const filtered = demoTours.filter((t) => t.destination?._id === countryId);
    return {
      data: {
        success: true,
        message: "Tours retrieved",
        data: filtered.length ? filtered : demoTours,
      },
    };
  }
  if (
    path === "/tours" ||
    path === "/tours/featured" ||
    path === "/tours/recommended" ||
    path === "/tours/combo" ||
    path === "/tours/offers" ||
    path.startsWith("/packages")
  ) {
    const paged = paginate(demoTours, searchParams);
    return { data: { success: true, message: "Tours retrieved", ...paged } };
  }
  if (path.startsWith("/tours/")) {
    const id = path.replace("/tours/", "");
    const found = demoTours.find((t) => t._id === id) || demoTours[0];
    return { data: { success: true, message: "Tour retrieved", data: found } };
  }

  // Visa Types & Visas
  if (path.startsWith("/visa-types")) {
    return {
      data: {
        success: true,
        message: "Visa types retrieved",
        data: demoVisaTypes,
      },
    };
  }
  if (path.startsWith("/visas/country/")) {
    const countryName = decodeURIComponent(path.replace("/visas/country/", "")).toLowerCase();
    const found =
      demoVisas.find((v) => v.countryName.toLowerCase().includes(countryName)) || demoVisas[0];
    return { data: { success: true, message: "Visa retrieved", data: found } };
  }
  if (path === "/visas" || path === "/visas/active") {
    const paged = paginate(demoVisas, searchParams);
    return { data: { success: true, message: "Visas retrieved", ...paged } };
  }
  if (path.startsWith("/visas/")) {
    const id = path.replace("/visas/", "");
    const found = demoVisas.find((v) => v._id === id) || demoVisas[0];
    return { data: { success: true, message: "Visa retrieved", data: found } };
  }

  // Blogs
  if (path.startsWith("/blogs/categories")) {
    return {
      data: {
        success: true,
        message: "Blog categories retrieved",
        data: demoBlogCategories,
      },
    };
  }
  if (path.startsWith("/blogs/")) {
    const id = path.replace("/blogs/", "");
    const found = demoBlogs.find((b) => b._id === id) || demoBlogs[0];
    return { data: { success: true, message: "Blog retrieved", data: found } };
  }
  if (path === "/blogs") {
    const paged = paginate(demoBlogs, searchParams);
    return { data: { success: true, message: "Blogs retrieved", ...paged } };
  }

  // Policy Pages
  if (path.startsWith("/policy-pages/slug/")) {
    const slug = path.replace("/policy-pages/slug/", "");
    const found = policyMockData.find((p) => p.slug === slug) || policyMockData[0];
    return { data: { success: true, message: "Policy retrieved", data: found } };
  }
  if (path.startsWith("/policy-pages")) {
    return { data: { success: true, message: "Policies retrieved", data: policyMockData } };
  }

  // Teams, Leadership & Authorizations
  if (path.startsWith("/teams")) {
    const paged = paginate(demoTeams, searchParams);
    return { data: { success: true, message: "Team retrieved", ...paged } };
  }
  if (path === "/leadership") {
    return {
      data: {
        success: true,
        message: "Leadership highlight retrieved",
        data: demoLeadership[0],
      },
    };
  }
  if (path.startsWith("/leadership")) {
    return { data: { success: true, message: "Leadership retrieved", data: demoLeadership } };
  }
  if (path.startsWith("/authorizations")) {
    return {
      data: {
        success: true,
        message: "Authorizations retrieved",
        data: demoAuthorizations,
      },
    };
  }

  // Default fallback for any other endpoint (authorizations, service-contact, stats, etc.)
  return {
    data: {
      success: true,
      message: "Demo mode response",
      data: [],
    },
  };
}

// IDs used to pre-render dynamic routes for the static export (next.config.js `output: "export"`)
const ids = (items: { _id: string }[]) => items.map((i) => i._id);
export const demoStaticIds = {
  jobCategories: ids(demoJobCategories),
  jobs: ids(demoJobs),
  partnerCompanies: ids(demoPartnerCompanies),
  tourCategories: ids(demoTourCategories),
  tours: ids(demoTours),
  blogCategories: ids(demoBlogCategories),
  blogs: ids(demoBlogs),
  policySlugs: policyMockData.map((p) => p.slug),
};
