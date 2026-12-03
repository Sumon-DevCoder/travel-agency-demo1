"use client";
import { useQuerySubmit } from "@/hooks/useQuery";
import { analytics } from "@/lib/analytics";
import {
  PackageTourFormData,
  packageTourSchema,
} from "@/lib/validations/query";
import { useCurrentUser } from "@/redux/authSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";

export default function PackageTourForm() {
  const { loading, submitQuery } = useQuerySubmit();
  const authUser = useSelector(useCurrentUser);

  const {
    register,
    handleSubmit,
    formState: { errors },
    // watch,
    reset,
    setValue,
    getValues,
  } = useForm<PackageTourFormData>({
    resolver: zodResolver(packageTourSchema),
    defaultValues: {
      name: "",
      email: "",
      contactNumber: "",
      startingDate: "",
      returnDate: "",
      visitingCountry: "",
      persons: 1,
      needsVisa: "no",
      visitingCities: "",
      airlineTicketCategory: "",
      specialRequirements: "",
    },
  });

  //   const formData = watch();

  // Auto-fill from logged-in user
  useEffect(() => {
    if (!authUser) return;
    const { name, email, contactNumber } = getValues();
    if (!name && authUser.name) {
      setValue("name", authUser.name);
    }
    if (!email && authUser.email) {
      setValue("email", authUser.email);
    }
    if (!contactNumber && authUser.phone) {
      setValue("contactNumber", authUser.phone);
    }
  }, [authUser, getValues, setValue]);

  const onSubmit = async (data: PackageTourFormData) => {
    try {
      await submitQuery(data, "package_tour");

      // Track successful form submission
      analytics.trackFormSubmit("Package Tour Query", true, {
        email: data.email,
        contact_number: data.contactNumber,
        visiting_country: data.visitingCountry,
        persons: data.persons,
        needs_visa: data.needsVisa,
      });

      reset();
    } catch (error: any) {
      // Track failed form submission
      analytics.trackFormSubmit("Package Tour Query", false);
      analytics.trackError(
        error?.message || "Package Tour query submission failed",
        "package_tour_form"
      );
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 md:px-10">
      <div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {/* Basic Information */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                {...register("name")}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all duration-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                placeholder="Enter your full name"
              />
              {errors.name && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                {...register("email")}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all duration-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Contact Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                {...register("contactNumber")}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all duration-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                placeholder="Enter your phone number"
              />
              {errors.contactNumber && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.contactNumber.message}
                </p>
              )}
            </div>

            {/* Dates */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Starting Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                {...register("startingDate")}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
              />
              {errors.startingDate && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.startingDate.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Return Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                {...register("returnDate")}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
              />
              {errors.returnDate && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.returnDate.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Airline Ticket Category{" "}
                <span className="text-xs text-gray-500">(Optional)</span>
              </label>
              <select
                {...register("airlineTicketCategory")}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
              >
                <option value="">Select an option</option>
                <option value="economy">Economy</option>
                <option value="business">Business</option>
                <option value="first_class">First Class</option>
              </select>
              {errors.airlineTicketCategory && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.airlineTicketCategory.message}
                </p>
              )}
            </div>

            {/* Destination Fields */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Visiting Country <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                {...register("visitingCountry")}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all duration-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                placeholder="Enter visiting country"
              />
              {errors.visitingCountry && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.visitingCountry.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Visiting Cities{" "}
                <span className="text-xs text-gray-500">(Optional)</span>
              </label>
              <input
                type="text"
                {...register("visitingCities")}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all duration-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                placeholder="Enter visiting cities"
              />
              {errors.visitingCities && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.visitingCities.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Number of Persons <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                {...register("persons", { valueAsNumber: true })}
                min="1"
                max="100"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all duration-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                placeholder="Enter number of persons"
              />
              {errors.persons && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.persons.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Visa Required <span className="text-red-500">*</span>
              </label>
              <select
                {...register("needsVisa")}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
              >
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
              {errors.needsVisa && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.needsVisa.message}
                </p>
              )}
            </div>

            {/* Special Requirements */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Special Requirements{" "}
                <span className="text-xs text-gray-500">(Optional)</span>
              </label>
              <textarea
                rows={6}
                {...register("specialRequirements")}
                className="w-full resize-none rounded-lg border border-gray-300 bg-white p-4 text-gray-900 transition-all duration-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                placeholder="Please specify your requirements..."
              />
              {errors.specialRequirements && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.specialRequirements.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:from-blue-700 hover:to-blue-800 hover:shadow-xl focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 sm:w-auto sm:px-10"
              >
                {loading ? "Submitting..." : "Send Query"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
