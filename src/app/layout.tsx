import FacebookPixelScript from "@/components/analytics/FacebookPixelScript";
import GoogleAnalyticsScript from "@/components/analytics/GoogleAnalyticsScript";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Roboto_Mono } from "next/font/google";
import "../styles/globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GrowX - Travel Agency Demo",
  description:
    "Travel Agency Demo by GrowX — a complete travel agency platform offering tour packages, visa assistance, and travel services.",
  icons: {
    icon: "/logo/logo.png",
  },
  // Google Search Console Verification
  other: {
    "google-site-verification":
      process.env["NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_CODE"] || "",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${plusJakarta.variable} ${robotoMono.variable} bg-[#fafbff] text-slate-900 antialiased selection:bg-indigo-600 selection:text-white`}
        suppressHydrationWarning={true}
      >
        {/* Analytics and facebook pixel */}
        <GoogleAnalyticsScript />
        <FacebookPixelScript />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
