"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "Which exams do you prepare students for?",
    answer:
      "We provide specialized coaching for SSC (CGL, CHSL, MTS, GD), Banking (IBPS PO/Clerk, SBI PO/Clerk), Railway Recruitment (RRB NTPC, Group D), and various Central and State Government examinations.",
  },
  {
    question: "Are mock tests included in the course?",
    answer:
      "Yes, regular mock tests based on the latest exam patterns are a core part of our curriculum. We conduct weekly assessments and full-length simulated tests with detailed performance analysis.",
  },
  {
    question: "Do you provide study material?",
    answer:
      "Absolutely. Every student receives comprehensive, updated study material, topic-wise practice sets, and daily current affairs notes specifically designed for competitive exam requirements.",
  },
  {
    question: "Are weekend batches available?",
    answer:
      "Yes, we offer flexible batch options including intensive weekend programs and morning/evening shifts to accommodate working professionals and outstation students.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="max-w-[1360px] mx-auto px-6 mb-16 md:mb-section">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 mb-12 md:mb-16">
        <div className="w-full lg:w-3/5" data-animate="fade-left">
          <h2 className="text-3xl md:text-5xl font-medium mb-4">
            Frequently Asked Questions
          </h2>
          <div className="section-title-line">
            <div className="section-title-dot" />
          </div>
        </div>
        <p
          className="w-full lg:w-2/5 text-text-secondary text-base md:text-lg"
          data-animate="fade-right"
        >
          Get answers to the most common queries about our admissions, batch
          timings, and result-oriented coaching methodology.
        </p>
      </div>

      {/* FAQ Grid */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
        data-animate="fade-up"
      >
        {FAQ_ITEMS.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className={`group bg-white border rounded-md transition-all duration-300 ${
                isOpen ? "border-brand-primary shadow-md" : "border-black/5"
              }`}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
              >
                <span className="text-base md:text-lg font-bold text-text-primary">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 md:h-6 md:w-6 flex-shrink-0 ml-4 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`px-6 md:px-8 pb-6 md:pb-8 text-base text-text-secondary leading-relaxed transition-all duration-300 ${
                  isOpen ? "block" : "hidden"
                }`}
              >
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
