"use client";

import { motion } from "framer-motion";

const COURSES = [
  {
    title: "SSC & Central Government",
    image: "https://images.pexels.com/photos/13246962/pexels-photo-13246962.jpeg?w=800&h=600&fit=crop",
    alt: "SSC Coaching",
    tags: ["CGL / CHSL", "MTS / GD", "Stenographer"],
    description:
      "Comprehensive preparation covering General Awareness, English, and Logical Reasoning for all major Staff Selection Commission tiers.",
  },
  {
    title: "Banking & Finance Sector",
    image: "https://images.pexels.com/photos/6289071/pexels-photo-6289071.jpeg?w=800&h=600&fit=crop",
    alt: "Banking Careers",
    tags: ["IBPS PO / Clerk", "SBI Specialists", "RRB Assistant"],
    description:
      "Intensive training for Officer and Clerical positions with specialized focus on Speed Mathematics and Data Interpretation.",
  },
  {
    title: "Railway Recruitment (RRB)",
    image: "https://images.pexels.com/photos/16456875/pexels-photo-16456875.jpeg?w=800&h=600&fit=crop",
    alt: "Railway Exams",
    tags: ["NTPC", "Group D", "ALP / Technical"],
    description:
      "Exam-focused practice for Indian Railways recruitment across technical and non-technical categories.",
  },
];

export default function Courses() {
  return (
    <section id="courses" className="max-w-[1360px] mx-auto px-6 mb-16 md:mb-section">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 mb-12 md:mb-16">
        <div className="w-full lg:w-3/5" data-animate="fade-left">
          <h2 className="text-3xl md:text-5xl font-medium mb-4">
            Focused Exam Streams
          </h2>
          <div className="section-title-line">
            <div className="section-title-dot" />
          </div>
        </div>
        <p
          className="w-full lg:w-2/5 text-text-secondary text-base md:text-lg"
          data-animate="fade-right"
        >
          Our programs are tailored for the latest Indian recruitment board
          patterns including Staff Selection, Banking, and Railways.
        </p>
      </div>

      {/* Course Items */}
      <div className="grid grid-cols-1 gap-12 md:gap-10">
        {COURSES.map((course) => (
          <div key={course.title} className="group" data-animate="fade-up">
            <div className="flex flex-col lg:flex-row gap-6 md:gap-10 p-4 md:p-5 rounded-md hover:bg-white transition-colors duration-500">
              {/* Image */}
              <div className="w-full lg:w-[45%] h-[250px] md:h-[380px] rounded-md overflow-hidden">
                <img
                  src={course.image}
                  alt={course.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="w-full lg:w-[55%] flex flex-col justify-between py-2 md:py-4">
                <div>
                  <div className="mb-6">
                    <h3 className="text-2xl md:text-4xl font-semibold text-text-primary mb-3">
                      {course.title}
                    </h3>
                    <div className="section-title-line">
                      <div className="section-title-dot" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 md:gap-3 mb-6 md:mb-8">
                    {course.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-neutral-surface px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs font-bold uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-text-secondary text-base md:text-lg max-w-md">
                    {course.description}
                  </p>
                </div>

                <div className="flex items-center mt-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center bg-black text-white px-8 py-3.5 rounded-md text-xs font-bold uppercase hover:bg-brand-primary transition-all min-w-[160px]"
                  >
                    Enroll Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
