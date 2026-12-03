"use client";
import CounterInput from "@/components/shared/CounterInput";
// import RadioGroup from "@/components/shared/RadioGroup";
import { useQuerySubmit } from "@/hooks/useQuery";
import { analytics } from "@/lib/analytics";
import { accommodationOptions, yesNoOptions } from "@/lib/optionsData";
import { HajjUmrahFormData, hajjUmrahSchema } from "@/lib/validations/query";
import { useCurrentUser } from "@/redux/authSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";

export default function HajjUmrahForm() {
  const { loading, submitQuery } = useQuerySubmit();
  const authUser = useSelector(useCurrentUser);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<HajjUmrahFormData>({
    resolver: zodResolver(hajjUmrahSchema),
    defaultValues: {
      name: "",
      email: "",
      contactNumber: "",
      startingDate: "",
      returnDate: "",
      airlineTicketCategory: "",
      makkahNights: 0,
      madinaNights: 0,
      maleAdults: 0,
      femaleAdults: 0,
      children: 0,
      accommodationType: "",
      foodsIncluded: "",
      guideRequired: "",
      privateTransportation: "",
      specialRequirements: "",
    },
  });

  const formData = watch();

  // Auto-fill from logged-in user
  useEffect(() => {
    if (!authUser) return;
    if (!formData.name && authUser.name) {
      setValue("name", authUser.name);
    }
    if (!formData.email && authUser.email) {
      setValue("email", authUser.email);
    }
    if (!formData.contactNumber && authUser.phone) {
      setValue("contactNumber", authUser.phone);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authUser]);

  const onSubmit = async (data: HajjUmrahFormData) => {
    try {
      await submitQuery(data, "hajj_umrah");

      // Track successful form submission
      analytics.trackFormSubmit("Hajj Umrah Query", true, {
        email: data.email,
        contact_number: data.contactNumber,
        accommodation_type: data.accommodationType,
        total_persons:
          (data.maleAdults || 0) +
          (data.femaleAdults || 0) +
          (data.children || 0),
      });

      reset();
    } catch (error: any) {
      // Track failed form submission
      analytics.trackFormSubmit("Hajj Umrah Query", false);
      analytics.trackError(
        error?.message || "Hajj Umrah query submission failed",
        "hajj_umrah_form"
      );
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 md:px-10">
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
              Starting Date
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
              Return Date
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
              <option value="first-class">First Class</option>
            </select>
            {errors.airlineTicketCategory && (
              <p className="mt-1.5 text-sm text-red-600">
                {errors.airlineTicketCategory.message}
              </p>
            )}
          </div>

          {/* Counter Fields */}
          <CounterInput
            label="Nights Stay in Makkah"
            field="makkahNights"
            value={formData.makkahNights}
            onChange={(newValue) => setValue("makkahNights", newValue)}
          />
          {errors.makkahNights && (
            <div className="-mt-4 mb-2">
              <p className="text-sm text-red-600">
                {errors.makkahNights.message}
              </p>
            </div>
          )}

          <CounterInput
            label="Nights Stay in Madina"
            field="madinaNights"
            value={formData.madinaNights}
            onChange={(newValue) => setValue("madinaNights", newValue)}
          />
          {errors.madinaNights && (
            <div className="-mt-4 mb-2">
              <p className="text-sm text-red-600">
                {errors.madinaNights.message}
              </p>
            </div>
          )}

          <CounterInput
            label="How Many Male Adult(s)"
            field="maleAdults"
            value={formData.maleAdults}
            onChange={(newValue) => setValue("maleAdults", newValue)}
          />
          {errors.maleAdults && (
            <div className="-mt-4 mb-2">
              <p className="text-sm text-red-600">
                {errors.maleAdults.message}
              </p>
            </div>
          )}

          <CounterInput
            label="How Many Female Adult(s)"
            field="femaleAdults"
            value={formData.femaleAdults}
            onChange={(newValue) => setValue("femaleAdults", newValue)}
          />
          {errors.femaleAdults && (
            <div className="-mt-4 mb-2">
              <p className="text-sm text-red-600">
                {errors.femaleAdults.message}
              </p>
            </div>
          )}

          <CounterInput
            label="How Many Child(s)"
            field="children"
            value={formData.children}
            onChange={(newValue) => setValue("children", newValue)}
          />
          {errors.children && (
            <div className="-mt-4 mb-2">
              <p className="text-sm text-red-600">{errors.children.message}</p>
            </div>
          )}

          {/* Radio Groups */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <label className="mb-3 block text-sm font-semibold text-gray-700">
                Accommodation Type
              </label>
              <div className="flex flex-wrap gap-4">
                {accommodationOptions.map((option) => (
                  <label
                    key={option.value}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 transition-all duration-200 hover:border-blue-500 hover:bg-blue-50"
                  >
                    <input
                      type="radio"
                      {...register("accommodationType")}
                      value={option.value}
                      className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
              {errors.accommodationType && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.accommodationType.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-gray-700">
              Foods Included
            </label>
            <div className="flex gap-4">
              {yesNoOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 transition-all duration-200 hover:border-blue-500 hover:bg-blue-50"
                >
                  <input
                    type="radio"
                    {...register("foodsIncluded")}
                    value={option.value}
                    className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{option.label}</span>
                </label>
              ))}
            </div>
            {errors.foodsIncluded && (
              <p className="mt-1.5 text-sm text-red-600">
                {errors.foodsIncluded.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-gray-700">
              Guide Required
            </label>
            <div className="flex gap-4">
              {yesNoOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 transition-all duration-200 hover:border-blue-500 hover:bg-blue-50"
                >
                  <input
                    type="radio"
                    {...register("guideRequired")}
                    value={option.value}
                    className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{option.label}</span>
                </label>
              ))}
            </div>
            {errors.guideRequired && (
              <p className="mt-1.5 text-sm text-red-600">
                {errors.guideRequired.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-gray-700">
              Private Transportation
            </label>
            <div className="flex gap-4">
              {yesNoOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 transition-all duration-200 hover:border-blue-500 hover:bg-blue-50"
                >
                  <input
                    type="radio"
                    {...register("privateTransportation")}
                    value={option.value}
                    className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{option.label}</span>
                </label>
              ))}
            </div>
            {errors.privateTransportation && (
              <p className="mt-1.5 text-sm text-red-600">
                {errors.privateTransportation.message}
              </p>
            )}
          </div>

          {/* Special Requirements */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Any other special requirements{" "}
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
  );
}
