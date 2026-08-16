import { ArrowRight } from "lucide-react";

export default function CTABar() {
  return (
    <section id="contact" className="max-w-[1360px] mx-auto px-6 mb-16 md:mb-24">
      <div
        className="bg-neutral-surface p-8 lg:p-12 rounded-md border border-black/10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm"
        data-animate="fade-up"
      >
        <div className="space-y-4 text-center md:text-left">
          <h3 className="text-xl md:text-[34px] leading-[1.2] max-w-[700px] font-bold">
            Join thousands of aspirants already growing with Aspire Academy.
          </h3>
          <p className="text-text-secondary text-base md:text-lg font-medium">
            New Batches starting for SSC, Banking, and Railways recruitment
            2024-25.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <a
            href="#courses"
            className="inline-flex items-center justify-center bg-brand-primary text-white px-8 py-4 md:px-[32px] md:py-[18px] rounded-md text-sm font-bold uppercase gap-3 transition-transform duration-300 hover:-translate-y-1 shadow-lg shadow-brand-primary/20 w-full sm:w-[220px]"
          >
            <span>See Courses</span>
            <ArrowRight className="w-4 h-4 md:w-[18px] md:h-[18px]" />
          </a>
          <a
            href="tel:+91XXXXXXXXXX"
            className="inline-flex items-center justify-center bg-black text-white px-8 py-4 md:px-[32px] md:py-[18px] rounded-md text-sm font-bold uppercase transition-transform duration-300 hover:-translate-y-1 border border-white/10 w-full sm:w-[220px]"
          >
            <span>Call Enquiries</span>
          </a>
        </div>
      </div>
    </section>
  );
}
