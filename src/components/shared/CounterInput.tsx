"use client";
import React from "react";

type CounterInputProps = {
  label: string;
  field: string;
  value: number;
  onChange: (newValue: number) => void;
};

const CounterInput: React.FC<CounterInputProps> = ({
  label,
  value,
  onChange,
}) => {
  const decrease = () => onChange(Math.max(0, value - 1));
  const increase = () => onChange(value + 1);

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>
      <div className="relative">
        {/* Decrease Button */}
        <div className="absolute inset-y-0 left-2 z-10 flex items-center">
          <button
            type="button"
            onClick={decrease}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white text-lg font-bold text-blue-600 shadow-sm transition-all duration-200 hover:border-blue-500 hover:bg-blue-50 hover:shadow-md sm:h-10 sm:w-10"
          >
            -
          </button>
        </div>

        {/* Value Input */}
        <input
          type="text"
          value={value}
          readOnly
          className="block w-full rounded-lg border border-gray-300 bg-white px-12 py-3 text-center text-gray-900 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
        />

        {/* Increase Button */}
        <div className="absolute inset-y-0 right-2 z-10 flex items-center">
          <button
            type="button"
            onClick={increase}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white text-lg font-bold text-blue-600 shadow-sm transition-all duration-200 hover:border-blue-500 hover:bg-blue-50 hover:shadow-md sm:h-10 sm:w-10"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default CounterInput;
