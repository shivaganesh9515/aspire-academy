"use client";

import { motion } from "framer-motion";

const EXAM_TAGS = [
  { label: "SSC CGL", className: "bg-white border border-black/5", anim: "animation-float" },
  { label: "IBPS PO", className: "bg-brand-primary text-white", anim: "animation-float-slow" },
  { label: "RRB NTPC", className: "bg-white border border-black/5", anim: "animation-float" },
  { label: "SBI CLERK", className: "bg-white border border-black/5", anim: "animation-float-slow" },
  { label: "SSC CHSL", className: "bg-white border border-black/5", anim: "animation-float" },
  { label: "UPPSC", className: "bg-brand-primary text-white", anim: "animation-float" },
  { label: "BANK CLERK", className: "bg-white border border-black/5", anim: "animation-float-slow" },
  { label: "MTS", className: "bg-white border border-black/5", anim: "animation-float" },
];

export default function HeroCards() {
  return (
    <div className="bg-neutral-surface flex flex-col items-center justify-center pt-[60px] md:pt-[100px] pb-12 md:pb-20 relative">
      {/* Two Main Cards */}
      <div className="w-full max-w-[1100px] mx-auto px-6 -mt-[120px] md:-mt-[180px] z-30 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Left Content Card */}
          <motion.div
            className="bg-white p-6 md:p-8 rounded-md shadow-card border-t-4 border-brand-primary flex flex-col justify-center min-h-[240px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl md:text-2xl font-bold mb-4 tracking-tighter">
              Excellence in Competitive Exams
            </h3>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-6">
              Expertly crafted curriculum for SSC, Banking, and Railways. We
              help Indian aspirants bridge the gap between effort and final
              selection with 500+ mock tests and expert mentorship.
            </p>
            <a
              href="#courses"
              className="inline-flex items-center justify-center bg-black text-white px-6 py-3 rounded-md hover:bg-brand-primary transition-all text-[10px] font-bold uppercase w-full sm:w-fit shadow-md"
            >
              Start Your Journey
            </a>
          </motion.div>

          {/* Right Image Card */}
          <motion.div
            className="relative h-[250px] md:h-[420px] bg-white rounded-md overflow-hidden shadow-card border-4 md:border-6 border-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <img
              src="https://images.pexels.com/photos/16504588/pexels-photo-16504588.jpeg?w=800&h=1200&fit=crop"
              alt="Indian Student Preparing"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>

      {/* Floating Exam Tags */}
      <div className="relative w-full max-w-[1360px] mt-12 md:mt-24 md:h-[400px] overflow-visible md:overflow-hidden z-30">
        {/* Large Background Text */}
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          <div className="text-[80px] md:text-[140px] font-black text-black/5 uppercase select-none whitespace-nowrap">
            ASPIRE<span className="hidden md:inline"> COACHING</span>
          </div>
        </div>

        {/* Floating Tags - Grid on mobile, absolute on desktop */}
        <div className="grid grid-cols-2 gap-3 px-6 md:block md:relative md:w-full md:h-full md:px-0">
          {EXAM_TAGS.map((tag, i) => (
            <motion.div
              key={tag.label}
              className={`relative md:absolute px-4 py-3 md:px-8 md:py-4 rounded-full shadow-md text-xs md:text-base font-bold flex items-center justify-center ${tag.className} ${tag.anim}`}
              style={getDesktopPosition(i)}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              {tag.label}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function getDesktopPosition(i: number) {
  const positions = [
    { top: "32px", left: "5%" },
    { top: "160px", left: "10%" },
    { bottom: "48px", left: "25%" },
    { top: "48px", left: "42%" },
    { top: "32px", right: "22%" },
    { bottom: "80px", right: "5%" },
    { top: "176px", right: "12%" },
    { bottom: "40px", right: "38%" },
  ];
  return positions[i] || {};
}
