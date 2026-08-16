"use client";

import { useState, useEffect } from "react";

const TESTIMONIALS = [
  {
    quote:
      "\u201CThe mock tests and guidance helped improve my exam performance tremendously. The shortcut techniques for Quantitative Aptitude are life-savers.\u201D",
    name: "Rahul Sharma",
    role: "SSC CGL Qualifier",
    img: "https://images.pexels.com/photos/31851560/pexels-photo-31851560.jpeg?w=100&h=100&fit=crop",
  },
  {
    quote:
      "\u201CExcellent faculty and structured preparation approach. The platform not only provides high-quality courses but also ensures that learners stay motivated.\u201D",
    name: "Priya Iyer",
    role: "SBI PO 2023 Batch",
    img: "https://images.pexels.com/photos/37054813/pexels-photo-37054813.jpeg?w=100&h=100&fit=crop",
  },
  {
    quote:
      "\u201CThe study material is comprehensive and updated for the 2024 pattern. Doubts were cleared in 1-on-1 sessions which built my confidence.\u201D",
    name: "Ankit Verma",
    role: "RRB NTPC Selected",
    img: "https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?w=100&h=100&fit=crop",
  },
];

function TestimonialCard({
  quote,
  name,
  role,
  img,
}: {
  quote: string;
  name: string;
  role: string;
  img: string;
}) {
  return (
    <div className="bg-neutral-surface p-6 md:p-8 rounded-md border border-black/5 flex flex-col justify-between min-h-[250px] md:min-h-[300px] hover:border-brand-primary transition-all duration-500">
      <p className="text-lg md:text-[20px] md:leading-[32px] text-text-secondary font-medium">
        {quote}
      </p>
      <div className="flex items-center gap-3 mt-6">
        <div className="w-[45px] h-[45px] md:w-[55px] md:h-[55px] rounded-full overflow-hidden bg-white flex-shrink-0">
          <img
            src={img}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <div className="text-text-primary text-base md:text-[18px] font-bold leading-tight">
            {name}
          </div>
          <div className="text-brand-primary text-xs md:text-[14px] font-bold uppercase tracking-widest leading-tight mt-1">
            {role}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [idx1, setIdx1] = useState(0);
  const [idx2, setIdx2] = useState(1);
  const [fade1, setFade1] = useState(true);
  const [fade2, setFade2] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade1(false);
      setFade2(false);

      setTimeout(() => {
        setIdx1((prev) => (prev + 2) % TESTIMONIALS.length);
        setIdx2((prev) => {
          const next = (prev + 2) % TESTIMONIALS.length;
          return next === (idx1 + 2) % TESTIMONIALS.length
            ? (next + 1) % TESTIMONIALS.length
            : next;
        });
        setFade1(true);
        setFade2(true);
      }, 500);
    }, 6000);

    return () => clearInterval(interval);
  }, [idx1]);

  return (
    <section className="reviews py-16 md:py-24 px-6 lg:px-0 bg-white">
      <div className="max-w-[1360px] mx-auto space-y-12 md:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 mb-12 md:mb-16">
          <div className="w-full lg:w-3/5" data-animate="fade-left">
            <h2 className="text-3xl md:text-5xl font-medium mb-4">
              Student Success Stories
            </h2>
            <div className="section-title-line">
              <div className="section-title-dot" />
            </div>
          </div>
          <p
            className="w-full lg:w-2/5 text-text-secondary text-base md:text-lg"
            data-animate="fade-right"
          >
            Join the ranks of thousands who achieved their professional dreams
            through our disciplined coaching and expert guidance across India.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-[20px]">
          {/* Testimonial Cards */}
          <div className="flex flex-col gap-6 md:gap-[20px] order-2 lg:order-1">
            <div
              className="transition-opacity duration-500"
              style={{ opacity: fade1 ? 1 : 0 }}
            >
              <TestimonialCard {...TESTIMONIALS[idx1]} />
            </div>
            <div
              className="transition-opacity duration-500"
              style={{ opacity: fade2 ? 1 : 0 }}
            >
              <TestimonialCard {...TESTIMONIALS[idx2]} />
            </div>
          </div>

          {/* Large Image */}
          <div
            className="relative w-full h-[300px] md:h-[620px] rounded-md overflow-hidden bg-neutral-surface shadow-card order-1 lg:order-2"
            data-animate="fade-up"
          >
            <img
              src="https://images.pexels.com/photos/30855414/pexels-photo-30855414.jpeg?w=800&h=1200&fit=crop"
              alt="Aspire Success Story"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 md:p-10 text-white">
              <p className="text-lg md:text-2xl font-semibold mb-2">
                &quot;A disciplined environment for serious aspirants.&quot;
              </p>
              <p className="text-[10px] md:text-sm uppercase tracking-widest opacity-80">
                Final Selection Results 2024
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
