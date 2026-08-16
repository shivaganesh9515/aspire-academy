"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "COURSES", href: "#courses", number: "01" },
  { label: "SUBJECTS", href: "#subjects", number: "02" },
  { label: "OUR JOURNEY", href: "#journey", number: "03" },
  { label: "FAQ", href: "#faq", number: "04" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1000] px-4 md:px-10 py-3 bg-transparent transition-all duration-300 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <nav className="flex items-center justify-between w-full max-w-[1360px] mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <div className="text-xl md:text-2xl font-bold tracking-tighter text-text-primary uppercase">
            Aspire
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center bg-white rounded-full px-7 py-3.5 gap-8 shadow-card">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.number}
              href={item.href}
              className="nav-link-item group"
            >
              <span className="nav-number">{item.number}</span>
              <div className="btn-inner-wrap btn-slide-up">
                <div>{item.label}</div>
                <div className="text-brand-primary">{item.label}</div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <a
          href="#contact"
          className="flex items-center bg-black text-white rounded-md px-5 py-3 md:px-6 md:py-3.5 text-xs font-medium uppercase transition-all duration-300 hover:bg-brand-primary border border-black/5 shadow-sm group"
        >
          <div className="btn-inner-wrap btn-slide-up">
            <div>Enquire Now</div>
            <div>Enquire Now</div>
          </div>
        </a>
      </nav>
    </header>
  );
}
