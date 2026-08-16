"use client";

const STEPS = [
  {
    phase: "Phase One",
    title: "Concept Clarity",
    description:
      "Deep-dive into fundamentals with expert faculty to understand the 'why' behind every shortcut.",
  },
  {
    phase: "Phase Two",
    title: "Regular Practice",
    description:
      "Daily topic-wise assignments and live quizzes keep you in the 'exam zone' every single day.",
  },
  {
    phase: "Phase Three",
    title: "Mock Testing",
    description:
      "Simulate real pressure with tests designed on latest board patterns for speed and accuracy.",
  },
  {
    phase: "Final Phase",
    title: "Success Analysis",
    description:
      "Detailed diagnostic reports and 1-on-1 sessions to eliminate weak spots for peak performance.",
  },
];

export default function Journey() {
  return (
    <section id="journey" className="max-w-[1360px] mx-auto px-6 mb-16 md:mb-section">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 mb-12 md:mb-16">
        <div className="w-full lg:w-3/5" data-animate="fade-left">
          <h2 className="text-3xl md:text-5xl font-medium mb-4">
            The Student Journey
          </h2>
          <div className="section-title-line">
            <div className="section-title-dot" />
          </div>
        </div>
        <p
          className="w-full lg:w-2/5 text-text-secondary text-base md:text-lg"
          data-animate="fade-right"
        >
          Your path from an aspirant to a successful government professional is
          guided by our structured 4-step framework designed for results.
        </p>
      </div>

      {/* Step Cards */}
      <div className="relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative z-10">
          {STEPS.map((step, i) => (
            <div
              key={step.phase}
              className="flex flex-col group"
              data-animate="fade-up"
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
            >
              <div className="bg-white p-6 md:p-8 rounded-md shadow-sm border border-black/5 hover:bg-brand-primary transition-all duration-300 group relative overflow-hidden h-full">
                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 bg-brand-primary/10 text-brand-primary group-hover:bg-white/20 group-hover:text-white text-xs font-bold uppercase tracking-widest rounded-sm mb-4 transition-colors">
                    {step.phase}
                  </span>
                  <h4 className="text-lg md:text-xl font-bold mb-4 uppercase group-hover:text-white transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-base text-text-secondary group-hover:text-white/80 leading-relaxed transition-colors">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
