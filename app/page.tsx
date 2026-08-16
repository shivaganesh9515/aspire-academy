import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HeroCards from "@/components/HeroCards";
import Courses from "@/components/Courses";
import Subjects from "@/components/Subjects";
import Journey from "@/components/Journey";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTABar from "@/components/CTABar";
import Footer from "@/components/Footer";
import ScrollRevealProvider from "@/components/ScrollRevealProvider";

export default function Home() {
  return (
    <ScrollRevealProvider>
      <Header />

      <main className="flex-grow">
        <Hero />
        <HeroCards />
        <Courses />
        <Subjects />
        <Journey />
        <Testimonials />
        <FAQ />
        <CTABar />
      </main>

      <Footer />
    </ScrollRevealProvider>
  );
}
