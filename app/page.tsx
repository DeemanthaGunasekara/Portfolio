import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Academics from "@/components/Academics";
import About from "@/components/About";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Deemantha Gunasekara",
    alternateName: ["Deemantha Portfolio", "Deemantha Gunasekara Portfolio"],
    url: "https://deemantha.is-a.dev/",
  };

  return (
    <div className="min-h-screen bg-canvas text-heading selection:bg-accent selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-[116px]">
        <Hero />
        <Projects />
        <Academics />
        <About />
      </main>
      <Footer />
    </div>
  );
}