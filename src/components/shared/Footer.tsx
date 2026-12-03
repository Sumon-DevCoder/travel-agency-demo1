import { useCompanyInfo } from "@/hooks/useCompanyInfo";
import { useGetCompanyImagesQuery } from "@/redux/api/features/companyImages/companyImagesApi";
import { useSubscribeNewsletterMutation } from "@/redux/api/features/newsletter/newsletterApi";
import {
  CreditCard,
  Facebook,
  Instagram,
  Linkedin,
  Shield,
  Twitter,
  Youtube,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import newLogo from "../../../public/logo/logo.png";

// WhatsApp Icon Component
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
  </svg>
);

interface FooterProps {
  // Remove companyData prop since we'll use the hook internally
}

const Footer = ({}: FooterProps) => {
  const [email, setEmail] = useState("");
  const [subscribeNewsletter, { isLoading: isSubscribing }] =
    useSubscribeNewsletterMutation();

  // Get company info using custom hook
  const {
    getPrimaryPhone,
    getPrimaryEmail,
    getAddress,
    getHeadOffice,
    getBranchOffice,
    getSocialLinks,
    getDescription,
    getCompanyName,
    getLogo,
    getOpeningHours,
  } = useCompanyInfo();

  // Get company images directly from API
  const { data: companyImagesResponse } = useGetCompanyImagesQuery();

  // Extract company images data
  const companyImages = Array.isArray(companyImagesResponse?.data)
    ? companyImagesResponse?.data?.[0]
    : companyImagesResponse?.data;

  // Get affiliation and payment images
  const affiliations = companyImages?.affiliation || [];
  const paymentMethods = companyImages?.paymentAccept || [];

  // Dynamic contact info from company data
  const contactInfo = {
    phone: getPrimaryPhone(),
    email: getPrimaryEmail(),
    address: getAddress(),
    openingHours: getOpeningHours(),
  };

  // Newsletter subscription handler
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      const response = await subscribeNewsletter({ email }).unwrap();
      toast.success(response.message || "Successfully subscribed!");
      setEmail("");
    } catch (err: any) {
      const errorMessage =
        err?.data?.message ||
        err?.message ||
        "Failed to subscribe. Please try again.";
      toast.error(errorMessage);
    }
  };

  // Dynamic social links from company data
  const socialLinksData = getSocialLinks();

  // Generate WhatsApp link from phone number if WhatsApp URL is not provided
  const getWhatsAppLink = () => {
    const socialData = socialLinksData as any;
    if (socialData?.whatsapp) {
      return socialData.whatsapp;
    }
    // Generate WhatsApp link from phone number
    const phone = (contactInfo.phone || "").replace(/\D/g, ""); // Remove non-digits
    if (phone) {
      return `https://wa.me/${phone}`;
    }
    return "#";
  };

  const socialLinks = [
    {
      icon: Facebook,
      href: socialLinksData?.facebook || "#",
      color: "hover:text-blue-400",
      isActive: !!socialLinksData?.facebook,
    },
    {
      icon: Twitter,
      href: socialLinksData?.twitter || "#",
      color: "hover:text-sky-300",
      isActive: !!socialLinksData?.twitter,
    },
    {
      icon: Instagram,
      href: socialLinksData?.instagram || "#",
      color: "hover:text-pink-400",
      isActive: !!socialLinksData?.instagram,
    },
    {
      icon: Linkedin,
      href: socialLinksData?.linkedin || "#",
      color: "hover:text-blue-500",
      isActive: !!socialLinksData?.linkedin,
    },
    {
      icon: Youtube,
      href: socialLinksData?.youtube || "#",
      color: "hover:text-red-400",
      isActive: !!socialLinksData?.youtube,
    },
    {
      icon: WhatsAppIcon,
      href: getWhatsAppLink(),
      color: "hover:text-green-400",
      isActive: true, // Always show WhatsApp if phone number exists
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">
      {/* Top Signature Brand Gradient Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-400" />
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Middle Section - 4 Columns */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: About Us */}
          <div className="space-y-3">
            {/* Logo */}
            <div className="mb-4">
              <Image
                src={getLogo() || newLogo}
                alt={getCompanyName() || "GrowX Logo"}
                width={200}
                height={80}
                className="h-12 w-auto object-contain sm:h-14"
                style={{ objectFit: "contain" }}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = newLogo.src;
                }}
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {getDescription() ||
                "Travel Agency Demo by GrowX — a complete travel agency platform providing tour packages, visa processing, air tickets, and custom travel services."}
            </p>
            {/* Social Links */}
            <div className="flex gap-2 pt-3">
              {socialLinks
                .filter((social) => social.isActive)
                .map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:bg-primary flex h-8 w-8 items-center justify-center rounded bg-slate-800 text-slate-300 transition-all hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-white">Contact Info</h3>
            <div className="space-y-3">
              {/* Call Agent */}
              <div>
                <p className="text-xs text-slate-400">Call Agent</p>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="hover:text-primary text-sm font-medium text-white transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </div>

              {/* Send Email */}
              <div>
                <p className="text-xs text-slate-400">Send Email</p>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="hover:text-primary text-sm font-medium break-all text-white transition-colors"
                  title={contactInfo.email}
                >
                  {contactInfo.email}
                </a>
              </div>

              {/* Address */}
              <div>
                <p className="text-xs text-slate-400">Address</p>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs font-semibold text-slate-300">HEAD OFFICE</p>
                    <p className="text-sm leading-relaxed font-medium text-white">
                      {getHeadOffice()}
                    </p>
                  </div>
                  {getBranchOffice() && (
                    <div>
                      <p className="text-xs font-semibold text-slate-300">BRANCH OFFICE</p>
                      <p className="text-sm leading-relaxed font-medium text-white">
                        {getBranchOffice()}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Opening Time */}
              <div>
                <p className="text-xs text-slate-400">Opening Time</p>
                <p className="text-sm font-medium text-white">
                  {contactInfo.openingHours}
                </p>
              </div>
            </div>
          </div>

          {/* Column 3: Useful Links */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-white">Useful links</h3>
            <ul className="space-y-1.5">
              <li>
                <Link
                  href="/about-us"
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/package"
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  Destination
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  News & Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  Contacts
                </Link>
              </li>
            </ul>
            {/* Legal & Policies */}
            <div className="pt-3">
              <h4 className="mb-2 text-sm font-semibold text-white">
                Legal & Policies
              </h4>
              <ul className="space-y-1.5">
                <li>
                  <Link
                    href="/terms-conditions"
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/refund-policy"
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    Refund Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-white">Newsletter</h3>
            <p className="text-sm text-slate-400">
              Enter your email address to register to our newsletter
              subscription
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2.5">
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter mail"
                  className="focus:border-primary focus:ring-primary flex-1 rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:ring-1 focus:outline-none"
                  disabled={isSubscribing}
                  required
                />
                <button
                  type="submit"
                  disabled={isSubscribing || !email}
                  className="rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubscribing ? "..." : "SUBSCRIBE"}
                </button>
              </div>
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="privacy-check"
                  className="text-primary focus:ring-primary mt-0.5 h-3.5 w-3.5 rounded border-slate-700 bg-slate-800"
                  required
                />
                <label
                  htmlFor="privacy-check"
                  className="text-xs text-slate-400"
                >
                  I agree to the{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-primary hover:text-primary/80"
                  >
                    Privacy Policy
                  </Link>
                </label>
              </div>
            </form>
          </div>
        </div>

        {/* Affiliations Section */}
        {affiliations && affiliations.length > 0 && (
          <div className="mt-8 border-t border-slate-700 pt-6">
            <h3 className="mb-4 text-center text-base font-semibold text-white">
              Our Affiliations
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {affiliations.map((affiliation: string, index: number) => (
                <div
                  key={index}
                  className="hover:border-primary flex w-32 items-center justify-center rounded border border-slate-700 bg-slate-800 p-3 transition-all sm:w-36 md:w-40"
                >
                  <div className="flex h-14 w-full items-center justify-center">
                    <Image
                      src={affiliation}
                      alt={`Affiliation ${index + 1}`}
                      width={120}
                      height={60}
                      className="h-full w-auto max-w-full object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Section - Copyright and Payment Methods */}
      <div className="border-t border-slate-800 bg-slate-950">
        <div className="container mx-auto px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
            {/* Copyright */}
            <div className="flex flex-col items-center gap-1 text-center text-sm text-slate-500 lg:items-start lg:text-left">
              <p>
                Copyright © {new Date().getFullYear()}{" "}
                <a
                  href="https://growxdg.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {getCompanyName() || "GrowX"}
                </a>
                . All Rights Reserved.
              </p>
              <p className="text-xs text-slate-500">
                Client Demo Site • Owned &amp; Developed by{" "}
                <a
                  href="https://growxdg.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline"
                >
                  GrowX (growxdg.vercel.app)
                </a>{" "}
                | Developer:{" "}
                <a
                  href="https://sumon-devcoder.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-400 hover:underline"
                >
                  sumon-devcoder.vercel.app
                </a>
              </p>
            </div>

            {/* Payment Methods */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {paymentMethods.map((method: string, index: number) => {
                const isImageUrl =
                  typeof method === "string" && method.startsWith("http");
                const methodName =
                  typeof method === "string" ? method : `Payment ${index + 1}`;

                return (
                  <div
                    key={index}
                    className="flex h-7 items-center justify-center rounded bg-white px-2.5 transition-all hover:shadow-sm sm:h-8 sm:px-3"
                  >
                    {isImageUrl ? (
                      <Image
                        src={method}
                        alt={`Payment Method ${index + 1}`}
                        width={60}
                        height={40}
                        className="h-6 w-auto object-contain sm:h-8"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                        }}
                      />
                    ) : (
                      <>
                        {methodName === "Visa" && (
                          <CreditCard className="h-5 w-5 text-blue-600 sm:h-6 sm:w-6" />
                        )}
                        {methodName === "Mastercard" && (
                          <CreditCard className="h-5 w-5 text-red-500 sm:h-6 sm:w-6" />
                        )}
                        {methodName === "bKash" && (
                          <span className="text-sm font-bold text-pink-500">
                            bK
                          </span>
                        )}
                        {methodName === "Nagad" && (
                          <span className="text-sm font-bold text-orange-500">
                            N
                          </span>
                        )}
                        {!["Visa", "Mastercard", "bKash", "Nagad"].includes(
                          methodName
                        ) && (
                          <Shield className="h-4 w-4 text-gray-600 sm:h-5 sm:w-5" />
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
