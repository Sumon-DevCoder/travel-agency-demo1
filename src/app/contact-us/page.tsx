/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

// pages/contact.js or components/ContactForm.js
import PageHero from "@/components/shared/PageHero";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";
import { analytics } from "@/lib/analytics";
import {
  ContactFormData,
  useSubmitContactMutation,
} from "@/redux/api/features/contact/contactApi";
import React, { useState } from "react";
import { toast } from "sonner";
import ContactInfoSection from "./ContactInfo";

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isRobot, setIsRobot] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const [submitContact, { isLoading: isSubmitting }] =
    useSubmitContactMutation();

  // Get company info using custom hook
  const { companyInfo } = useCompanyInfo();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      const message = "Name is required";
      setSubmitStatus({ type: "error", message });
      toast.error(message, { duration: 3000, position: "top-center" });
      return false;
    }
    if (!formData.email.trim()) {
      const message = "Email is required";
      setSubmitStatus({ type: "error", message });
      toast.error(message, { duration: 3000, position: "top-center" });
      return false;
    }
    if (!formData.phone.trim()) {
      const message = "Phone number is required";
      setSubmitStatus({ type: "error", message });
      toast.error(message, { duration: 3000, position: "top-center" });
      return false;
    }
    if (!formData.message.trim()) {
      const message = "Message is required";
      setSubmitStatus({ type: "error", message });
      toast.error(message, { duration: 3000, position: "top-center" });
      return false;
    }
    if (!isRobot) {
      const message = "Please verify you are not a robot";
      setSubmitStatus({ type: "error", message });
      toast.error(message, { duration: 3000, position: "top-center" });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous status
    setSubmitStatus({ type: null, message: "" });

    // Validate form
    if (!validateForm()) {
      return;
    }

    try {
      const response = await submitContact(formData).unwrap();

      if (response.success) {
        setSubmitStatus({
          type: "success",
          message:
            response.message ||
            "Message sent successfully! We'll get back to you soon.",
        });

        // Track successful form submission
        analytics.trackFormSubmit("Contact Form", true, {
          email: formData.email,
          phone: formData.phone,
        });

        // Show success toast
        toast.success(
          response.message ||
            "Message sent successfully! We'll get back to you soon.",
          {
            duration: 4000,
            position: "top-center",
          }
        );

        // Reset form
        setFormData({ name: "", email: "", phone: "", message: "" });
        setIsRobot(false);
      } else {
        setSubmitStatus({
          type: "error",
          message:
            response.message || "Failed to send message. Please try again.",
        });

        // Track failed form submission
        analytics.trackFormSubmit("Contact Form", false);
      }
    } catch (error: any) {
      const errorMessage =
        error?.data?.message ||
        error?.message ||
        "Something went wrong. Please try again later.";

      setSubmitStatus({
        type: "error",
        message: errorMessage,
      });

      // Track error
      analytics.trackFormSubmit("Contact Form", false);
      analytics.trackError(errorMessage, "contact_form_submission");

      // Show error toast
      toast.error(errorMessage, {
        duration: 4000,
        position: "top-center",
      });
    }
  };

  return (
    <div className="bg-white">
      <PageHero
        title="Contact Us"
        subtitle="Get in touch with our overseas employment experts. We're here to help you with job opportunities, work permits, and visa processing."
        backgroundImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        height="medium"
        overlayOpacity={60}
      />
      <ContactInfoSection
        formData={formData}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        isRobot={isRobot}
        setIsRobot={setIsRobot}
        isSubmitting={isSubmitting}
        submitStatus={submitStatus}
      />
      <div className="b min-h-screen p-4">
        <div className="container mx-auto">
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            {/* Google Maps Section - Full Width */}
            <div className="map-section relative h-96 min-h-[600px] w-full">
              {/* Map Container */}
              <div className="h-full w-full">
                <iframe
                  src={
                    companyInfo?.googleMapUrl ||
                    "https://maps.google.com/maps?q=Cityport+Building,+Ashkona,+Dakshinkhan,+Dhaka-1230,+Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  }
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
