"use client";

import { motion } from "framer-motion";

const WORDS = [
  { text: "Learn", delay: 0 },
  { text: "Smarter", delay: 0.06 },
  { text: "and", delay: 0.12 },
  { text: "Prepare", delay: 0.18, break: true },
  { text: "Better.", delay: 0.24 },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden mb-12 md:mb-section">
      {/* Top Orange Background */}
      <div className="bg-brand-primary pt-[120px] md:pt-[148px] min-h-[500px] md:min-h-[632px] relative overflow-hidden">
        <div className="max-w-[1360px] mx-auto flex flex-col items-center gap-6 md:gap-10 text-center z-30 relative px-6">
          <h1 className="text-4xl md:text-[72px] lg:text-[88px] font-bold text-white leading-[1.1] max-w-[1150px]">
            {WORDS.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-[0.3em]"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: word.delay, duration: 0.3, ease: "easeOut" }}
              >
                {word.break && <br className="hidden md:block" />}
                {word.text}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <a
              href="#courses"
              className="inline-flex items-center justify-center bg-black text-white rounded-md px-8 py-4 md:px-10 md:py-5 text-sm font-bold uppercase hover:bg-neutral-surface hover:text-black transition-all shadow-lg min-w-[200px]"
            >
              Explore All Courses
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
