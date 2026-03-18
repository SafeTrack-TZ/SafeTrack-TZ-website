import { lazy, Suspense } from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";

const ProblemStatement = lazy(() => import("@/components/landing/ProblemStatement"));
const SolutionOverview = lazy(() => import("@/components/landing/SolutionOverview"));
const Features = lazy(() => import("@/components/landing/Features"));
const Benefits = lazy(() => import("@/components/landing/Benefits"));
const HowItWorks = lazy(() => import("@/components/landing/HowItWorks"));
const Industries = lazy(() => import("@/components/landing/Industries"));
const Pricing = lazy(() => import("@/components/landing/Pricing"));
const FAQ = lazy(() => import("@/components/landing/FAQ"));
const ContactForm = lazy(() => import("@/components/landing/ContactForm"));
const Footer = lazy(() => import("@/components/landing/Footer"));
const WhatsAppButton = lazy(() => import("@/components/landing/WhatsAppButton"));
const ScrollToTop = lazy(() => import("@/components/landing/ScrollToTop"));

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <ProblemStatement />
        <SolutionOverview />
        <Features />
        <Benefits />
        <HowItWorks />
        <Industries />
        <Pricing />
        <FAQ />
        <ContactForm />
        <Footer />
        <WhatsAppButton />
        <ScrollToTop />
      </Suspense>
    </main>
  );
};

export default Index;
