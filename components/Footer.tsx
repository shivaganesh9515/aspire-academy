export default function Footer() {
  return (
    <footer className="bg-black text-text-muted py-12 md:py-20 px-6 md:px-10">
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12 md:gap-16">
        {/* Brand & Contact */}
        <div className="space-y-8 md:space-y-12">
          <div className="text-white text-2xl font-bold tracking-tighter uppercase">
            Aspire
          </div>
          <div className="space-y-6 md:space-y-10">
            <p className="text-base md:text-lg">
              Main Campus Road,
              <br />
              Educational Hub, New Delhi 110001
            </p>
            <div className="space-y-4">
              <h4 className="text-white text-xs uppercase font-bold tracking-widest">
                Contact
              </h4>
              <div className="flex flex-col gap-2">
                <a
                  href="mailto:admissions@aspireacademy.in"
                  className="hover:text-white transition-colors text-base md:text-lg"
                >
                  admissions@aspireacademy.in
                </a>
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="hover:text-white transition-colors text-base md:text-lg"
                >
                  +91 XXXXX XXXXX
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Exams Covered */}
        <div className="md:col-span-1">
          <h4 className="text-white text-xs uppercase font-bold tracking-widest mb-6">
            Exams Covered
          </h4>
          <nav className="flex flex-col gap-3 text-base md:text-lg">
            <a href="#" className="hover:text-white transition-colors">
              SSC CGL / CHSL
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Banking (IBPS/SBI)
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Railway RRB/NTPC
            </a>
            <a href="#" className="hover:text-white transition-colors">
              State Govt Recruitment
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Foundation Batches
            </a>
          </nav>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-white text-xs uppercase font-bold tracking-widest mb-6">
            Resources
          </h4>
          <nav className="flex flex-col gap-3 text-base md:text-lg">
            <a href="#" className="hover:text-white transition-colors">
              Daily Current Affairs
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Mock Test Series
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Subject Assignments
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Batch Schedules
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Student Portal
            </a>
          </nav>
        </div>

        {/* Newsletter */}
        <div className="space-y-8">
          <h4 className="text-white text-xs uppercase font-bold tracking-widest">
            Newsletter
          </h4>
          <form className="relative">
            <input
              type="email"
              placeholder="Enter Email"
              className="w-full bg-white/10 border-none rounded-md px-4 py-3 text-white text-base md:text-lg focus:ring-1 focus:ring-brand-primary outline-none"
            />
            <button
              type="submit"
              className="absolute right-0 top-0 h-full px-4 flex items-center justify-center bg-brand-primary text-white text-[10px] font-bold uppercase rounded-r-md"
            >
              Join
            </button>
          </form>
          <div className="text-xs md:text-[10px] uppercase tracking-widest opacity-40">
            Admissions Open 2024-25
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1360px] mx-auto mt-16 md:mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-start text-[14px] md:text-[16px] gap-8 md:gap-6">
        <div className="flex flex-col md:flex-row gap-6 md:gap-20 items-start">
          <p>&copy; 2024 Aspire Competitive Academy.</p>
          <p className="max-w-md">
            Focused coaching, structured preparation, and expert guidance for
            competitive exams in India. Empowering aspirants to achieve their
            career goals through disciplined learning.
          </p>
        </div>
        <p>Built for the next generation of civil servants and professionals.</p>
      </div>
    </footer>
  );
}
