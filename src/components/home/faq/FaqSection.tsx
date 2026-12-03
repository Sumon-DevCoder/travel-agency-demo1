"use client";

import { useGetActiveFaqsQuery } from "@/redux/api/features/faq/faqApi";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface FaqItemProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FaqItem = ({ question, answer, isOpen, onToggle }: FaqItemProps) => {
  return (
    <div
      className={`group mb-4 rounded-2xl border p-5 transition-all duration-300 ${
        isOpen
          ? "border-indigo-200 bg-indigo-50/30 shadow-md shadow-indigo-500/5"
          : "border-slate-200/80 bg-white hover:border-indigo-200/80 hover:shadow-sm"
      }`}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-3.5 text-left transition-all duration-300"
      >
        <div className="shrink-0">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 ${
              isOpen
                ? "bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600"
            }`}
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 sm:h-5 sm:w-5 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>
        <h3 className="flex-1 text-sm leading-snug font-semibold text-slate-900 sm:text-base">
          {question}
        </h3>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-3.5 ml-12 border-l-2 border-indigo-400/70 pb-1 pl-4">
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FaqSection() {
  const [openFaqs, setOpenFaqs] = useState<Set<string>>(new Set());

  const { data: faqs, isLoading, error } = useGetActiveFaqsQuery();

  const toggleFaq = (id: string) => {
    setOpenFaqs((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  if (isLoading) {
    return (
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 text-center sm:mb-12 lg:mb-16">
              <h2 className="mb-3 text-2xl font-bold text-blue-600 sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
                Frequently Asked Questions
              </h2>
              <div className="mx-auto h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"></div>
            </div>
            <div className="animate-pulse">
              <div className="space-y-3 sm:space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-16 rounded bg-gray-100 sm:h-18 md:h-20"
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 text-center sm:mb-12 lg:mb-16">
              <h2 className="mb-3 text-2xl font-bold text-blue-600 sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
                Frequently Asked Questions
              </h2>
              <div className="mx-auto h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"></div>
            </div>
            <p className="text-center text-sm text-gray-600 sm:text-base md:text-lg">
              Unable to load FAQs at the moment.
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (!faqs || faqs.length === 0) {
    return (
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 text-center sm:mb-12 lg:mb-16">
              <h2 className="mb-3 text-2xl font-bold text-blue-600 sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
                Frequently Asked Questions
              </h2>
              <div className="mx-auto h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"></div>
            </div>
            <p className="text-center text-sm text-gray-600 sm:text-base md:text-lg">
              No FAQs available at the moment.
            </p>
          </div>
        </div>
      </section>
    );
  }

  // Split FAQs into two columns
  const allFaqs = faqs && Array.isArray(faqs) ? faqs : [];
  const midPoint = Math.ceil(allFaqs.length / 2);
  const leftColumn = allFaqs.slice(0, midPoint);
  const rightColumn = allFaqs.slice(midPoint);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
            <span className="mb-3 inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wider text-indigo-600 uppercase">
              Support &amp; Clarity
            </span>
            <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-500 sm:text-base">
              Quick answers about bookings, visa assistance, and travel support
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-6 lg:gap-8">
            {/* Left Column */}
            <div>
              {leftColumn.map((faq) => (
                <FaqItem
                  key={faq._id}
                  id={faq._id}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openFaqs.has(faq._id)}
                  onToggle={() => toggleFaq(faq._id)}
                />
              ))}
            </div>

            {/* Right Column */}
            <div>
              {rightColumn.map((faq) => (
                <FaqItem
                  key={faq._id}
                  id={faq._id}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openFaqs.has(faq._id)}
                  onToggle={() => toggleFaq(faq._id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
