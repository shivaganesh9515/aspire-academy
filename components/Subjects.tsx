"use client";

import { Calculator, Sun, Globe, BookOpen } from "lucide-react";

const SUBJECTS = [
  {
    title: "Quantitative Aptitude",
    icon: Calculator,
    topics: ["Arithmetic & Algebra", "Data Interpretation", "Speed Mathematics", "Geometry & Mensuration"],
  },
  {
    title: "Reasoning Ability",
    icon: Sun,
    topics: ["Logical Reasoning", "Puzzle Solving", "Analytical Ability", "Verbal & Non-Verbal"],
  },
  {
    title: "English Language",
    icon: BookOpen,
    topics: ["Grammar Fundamentals", "Reading Comprehension", "Vocabulary Building", "Writing Skills"],
  },
  {
    title: "General Awareness",
    icon: Globe,
    topics: ["Daily Current Affairs", "Static GK & Indian Polity", "Indian History & Geography", "Banking Awareness"],
  },
];

export default function Subjects() {
  return (
    <section id="subjects" className="bg-white py-16 md:py-24 mb-16 md:mb-section">
      <div className="max-w-[1360px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 mb-12 md:mb-16">
          <div className="w-full lg:w-3/5" data-animate="fade-left">
            <h2 className="text-3xl md:text-5xl font-medium mb-4">
              Core Subjects
            </h2>
            <div className="section-title-line">
              <div className="section-title-dot" />
            </div>
          </div>
          <p
            className="w-full lg:w-2/5 text-text-secondary text-base md:text-lg"
            data-animate="fade-right"
          >
            Mastering the fundamentals across all competitive verticals with
            India&apos;s top mentors and comprehensive subject expertise.
          </p>
        </div>

        {/* Subject Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SUBJECTS.map((subject) => {
            const Icon = subject.icon;
            return (
              <div
                key={subject.title}
                className="group relative p-6 md:p-8 bg-white border border-black/5 rounded-md hover:shadow-card transition-all duration-500 overflow-hidden"
                data-animate="fade-up"
              >
                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-bl-full -mr-12 -mt-12 group-hover:bg-brand-primary/10 transition-colors" />

                {/* Icon */}
                <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-md bg-neutral-surface group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Title */}
                <div className="mb-4">
                  <h4 className="text-lg md:text-xl font-bold mb-2 uppercase tracking-tighter group-hover:text-brand-primary transition-colors">
                    {subject.title}
                  </h4>
                  <div className="section-title-line group-hover:bg-brand-primary transition-colors">
                    <div className="section-title-dot group-hover:bg-brand-primary transition-colors" />
                  </div>
                </div>

                {/* Topics */}
                <ul className="text-base text-text-secondary space-y-3">
                  {subject.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary/40 group-hover:bg-brand-primary" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
