import { CompanyData } from "@/types/company";

export const companyInfo: CompanyData = {
  // Backend schema required fields
  companyName: "GrowX",
  logo: "/logo/logo.png", // Default local logo path
  email: ["connect.growx@gmail.com"],
  phone: ["+8801611-486480"],
  headOffice:
    "Flat-6/E & F, House 398, Cityport Building, Ashkona, Dakshinkhan, Dhaka-1230, Bangladesh",
  branchOffice: "",

  // Backend schema optional fields
  googleMapUrl:
    "https://maps.google.com/maps?q=Cityport+Building,+Ashkona,+Dakshinkhan,+Dhaka-1230,+Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed",
  description:
    "Travel Agency Demo by GrowX — a complete travel agency platform providing tour packages, visa processing, air tickets, and custom travel services for client demonstration.",

  // Backend schema social links
  socialLinks: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
    tiktok: "",
  },

  // Backend schema opening hours (string format)
  yearsOfExperience: 5,
  customer_review: "1200+",
  destinations: "50+",
  openingHours: "11:00 AM - 07:00 PM",
  close: "Sunday", // Backend schema required field

  // Legacy officeHours for backward compatibility

  // Timestamps
  createdAt: "2024-03-15T08:30:00.000Z",
  updatedAt: "2024-03-20T14:45:30.000Z",
};
