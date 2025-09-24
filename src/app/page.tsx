"use client";

import React from "react";
import HeroSection from "@/components/home/HeroSection";
import ClientSection from "@/components/home/ClientSection";
import ProductSection from "@/components/home/ProductSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ClientSection />
      <ProductSection />
      <WhyChooseSection />
      <CTASection />
    </div>
  );
}
