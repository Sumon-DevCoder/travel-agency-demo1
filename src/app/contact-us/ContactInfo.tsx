/* eslint-disable react/no-unescaped-entities */
"use client";

import { useCompanyInfo } from "@/hooks/useCompanyInfo";
import {
  AlertCircle,
  Calendar,
  CheckCircle,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

interface ContactInfoSectionProps {
  formData?: {
    name: string;
    email: string;
    phone: string;
    message: string;
  };
  handleInputChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  handleSubmit?: (e: React.FormEvent) => void;
  isRobot?: boolean;
  setIsRobot?: (value: boolean) => void;
  isSubmitting?: boolean;
  submitStatus?: {
    type: "success" | "error" | null;
    message: string;
  };
}

export default function ContactInfoSection({
  formData,
  handleInputChange,
  handleSubmit,
  isRobot,
  setIsRobot,
  isSubmitting,
  submitStatus,
}: ContactInfoSectionProps) {
  // Get company info using custom hook
  const { companyInfo } = useCompanyInfo();

  // Function to handle office card click - scroll to map section
  const handleOfficeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Create ripple effect
    const ripple = document.createElement("span");
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.classList.add("ripple-effect");

    const rippleContainer = e.currentTarget.querySelector(".ripple-container");
    if (rippleContainer) {
      rippleContainer.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    }

    // Scroll to the map section on the contact page
    setTimeout(() => {
      const mapSection = document.querySelector(".map-section");
      if (mapSection) {
        mapSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        // If map section not found, scroll to contact form
        const contactForm = document.querySelector(".contact-form-section");
        if (contactForm) {
          contactForm.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    }, 100);
  };

  // Get all phone numbers and emails
  const allPhones = companyInfo?.phone || ["+8801611-486480"];
  const allEmails = companyInfo?.email || ["connect.growx@gmail.com"];

  // Format opening hours for display
  const openingTimeDisplay = companyInfo?.openingHours
    ? companyInfo.openingHours
    : companyInfo?.close
      ? `8:00Am - 10:Pm, ${companyInfo.close} Close`
      : "8:00Am - 10:Pm, Friday Close";

  // Dynamic data from API or fallback to defaults
  const contactMethods = companyInfo
    ? [
        {
          icon: <Phone className="h-6 w-6" />,
          title: "Phone",
          primary: allPhones[0] || "+8801611-486480",
          secondary: allPhones[1] || "",
          allItems: allPhones,
          description: "Call us anytime",
          bgColor: "bg-green-500",
          hoverColor: "hover:bg-green-600",
          action: `tel:${allPhones[0]?.replace(/\s+/g, "") || "+8801611486480"}`,
          type: "phone" as const,
        },
        {
          icon: <Mail className="h-6 w-6" />,
          title: "Email Now",
          primary: allEmails[0] || "connect.growx@gmail.com",
          secondary: allEmails[1] || "",
          allItems: allEmails,
          description: "Send us a message",
          bgColor: "bg-green-500",
          hoverColor: "hover:bg-green-600",
          action: `mailto:${allEmails[0] || "connect.growx@gmail.com"}`,
          type: "email" as const,
        },
        {
          icon: <MapPin className="h-6 w-6" />,
          title: "Location",
          primary:
            companyInfo.headOffice ||
            "Flat-6/E & F, House 398, Cityport Building, Ashkona, Dakshinkhan, Dhaka-1230, Bangladesh",
          secondary: companyInfo.branchOffice
            ? `BRANCH: ${companyInfo.branchOffice}`
            : companyInfo.companyName || "GrowX",
          description: "Visit our office",
          bgColor: "bg-green-500",
          hoverColor: "hover:bg-green-600",
          action: "office",
        },
        {
          icon: <Calendar className="h-6 w-6" />,
          title: "Opening Time",
          primary: openingTimeDisplay,
          secondary: "",
          description: "Our business hours",
          bgColor: "bg-green-500",
          hoverColor: "hover:bg-green-600",
          action: "#",
        },
      ]
    : [
        {
          icon: <Phone className="h-6 w-6" />,
          title: "Phone",
          primary: "+8801611-486480",
          secondary: "",
          allItems: ["+8801611-486480"],
          description: "Call us anytime",
          bgColor: "bg-green-500",
          hoverColor: "hover:bg-green-600",
          action: "tel:+8801611486480",
          type: "phone" as const,
        },
        {
          icon: <Mail className="h-6 w-6" />,
          title: "Email Now",
          primary: "connect.growx@gmail.com",
          secondary: "",
          allItems: ["connect.growx@gmail.com"],
          description: "Send us a message",
          bgColor: "bg-green-500",
          hoverColor: "hover:bg-green-600",
          action: "mailto:connect.growx@gmail.com",
          type: "email" as const,
        },
        {
          icon: <MapPin className="h-6 w-6" />,
          title: "Location",
          primary:
            "Flat-6/E & F, House 398, Cityport Building, Ashkona, Dakshinkhan, Dhaka-1230, Bangladesh",
          secondary: "GrowX",
          description: "Visit our office",
          bgColor: "bg-green-500",
          hoverColor: "hover:bg-green-600",
          action: "#",
        },
        {
          icon: <Calendar className="h-6 w-6" />,
          title: "Opening Time",
          primary: "8:00Am - 10:Pm, Friday Close",
          secondary: "",
          description: "Our business hours",
          bgColor: "bg-green-500",
          hoverColor: "hover:bg-green-600",
          action: "#",
        },
      ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Contact Methods - Left Side Layout */}
        <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Left Column - Contact Info Cards */}
          <div className="lg:col-span-1">
            <div className="space-y-4">
              {contactMethods.map((method, index) => {
                const isPhone = method.type === "phone";
                const isEmail = method.type === "email";
                const allItems = (method as any).allItems || [];

                return (
                  <div
                    key={index}
                    onClick={(e) => {
                      if (method.action === "office") {
                        handleOfficeClick(e);
                      } else if (method.action !== "#") {
                        if (isPhone && allItems.length > 0) {
                          window.open(
                            `tel:${allItems[0].replace(/\s+/g, "")}`,
                            "_self"
                          );
                        } else if (isEmail && allItems.length > 0) {
                          window.open(`mailto:${allItems[0]}`, "_self");
                        } else {
                          window.open(method.action, "_self");
                        }
                      }
                    }}
                    className="group relative cursor-pointer overflow-hidden rounded-lg border border-gray-200 bg-gray-50 p-5 shadow-sm transition-all duration-300 hover:shadow-md"
                  >
                    {/* Ripple container for office */}
                    {method.action === "office" && (
                      <div className="ripple-container absolute inset-0" />
                    )}

                    {/* Title */}
                    <h3 className="mb-3 text-base font-bold text-gray-900">
                      {method.title}
                    </h3>

                    {/* Icon - Green Circle */}
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white">
                      {method.title === "Email Now" ? (
                        <span className="text-xl font-bold">@</span>
                      ) : (
                        method.icon
                      )}
                    </div>

                    {/* Details */}
                    <div className="space-y-1">
                      {isPhone || isEmail ? (
                        <>
                          {allItems.map((item: string, itemIndex: number) => (
                            <a
                              key={itemIndex}
                              href={
                                isPhone
                                  ? `tel:${item.replace(/\s+/g, "")}`
                                  : `mailto:${item}`
                              }
                              onClick={(e) => e.stopPropagation()}
                              className="block text-sm font-medium text-gray-700 hover:text-green-600"
                            >
                              {item}
                            </a>
                          ))}
                        </>
                      ) : (
                        <>
                          <p className="text-sm font-medium text-gray-700">
                            {method.primary}
                          </p>
                          {method.secondary && (
                            <p className="text-sm font-medium text-gray-700">
                              {method.secondary}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Contact Form */}
          {formData && handleInputChange && handleSubmit && (
            <div className="lg:col-span-2">
              <div className="rounded-lg border border-gray-200 bg-green-50/30 p-8 shadow-sm">
                <h2 className="mb-8 text-3xl font-bold text-gray-800">
                  Reach Us Anytime
                </h2>

                {/* Status Messages */}
                {submitStatus?.type && (
                  <div
                    className={`mb-6 flex items-center gap-3 rounded-lg p-4 ${
                      submitStatus.type === "success"
                        ? "border border-green-200 bg-green-50 text-green-800"
                        : "border border-red-200 bg-red-50 text-red-800"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle className="h-5 w-5 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    )}
                    <span className="text-sm font-medium">
                      {submitStatus.message}
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Name<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Daniel Scoot"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-green-500 focus:outline-none"
                    />
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Phone<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Phone Number"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-green-500 focus:outline-none"
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Email<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email Us...."
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-green-500 focus:outline-none"
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Write Your Message<span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="What's on your mind"
                      rows={4}
                      className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-green-500 focus:outline-none"
                    />
                  </div>

                  {/* Robot Checkbox */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="robot-check"
                      checked={isRobot}
                      onChange={(e) => setIsRobot?.(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 bg-gray-100 text-green-600 focus:ring-2 focus:ring-green-500"
                    />
                    <label
                      htmlFor="robot-check"
                      className="text-sm text-gray-700"
                    >
                      I'm not a robot
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full transform items-center justify-center gap-2 rounded-lg bg-green-500 px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-green-600 hover:shadow-lg focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-400"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Submit Now"
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>

        <style jsx>{`
          .ripple-effect {
            position: absolute;
            border-radius: 50%;
            background: rgba(34, 197, 94, 0.4);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
          }

          @keyframes ripple-animation {
            to {
              transform: scale(2);
              opacity: 0;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
