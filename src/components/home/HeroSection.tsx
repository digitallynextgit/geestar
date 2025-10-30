"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export default function HeroSection() {
  return (
    <section className="max-w-[95vw] mx-auto">
      <div className="px-4 sm:px-6 lg:px-8 lg:h-[90vh] h-[100vh] lg:pt-36 pt-10 rounded-3xl bg-cover bg-center bg-no-repeat relative bg-[url('/images/banner-mobile.webp')] md:bg-[url('/images/banner.webp')] ">
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 "></div>

        {/* Content */}
        <div className="relative z-10 grid grid-cols-1 gap-12 items-start md:items-center max-w-7xl mx-auto">
          <AnimatedSection animation="fadeInLeft">
            <h1 className="text-3xl md:text-5xl font-bold lg:leading-14 leading-10 text-center md:text-left text-white lg:mb-6 drop-shadow-lg">
              Delivering Precision in
              <span className="text-red-500 text-3xl md:text-6xl drop-shadow-md text-white-border">
                <br /> Air Distribution
              </span>


              <br />
              Products Since 2000
            </h1>
            <p className="lg:text-md text-sm text-white/90 lg:mb-8 mb-3 leading-relaxed lg:text-left text-center md:text-left max-w-3xl drop-shadow-md">
              Trusted by HVAC contractors, clean-room integrators &
              infrastructure developers for premium air distribution solutions
              across India.
            </p>
            <div className="flex flex-row  justify-center md:justify-start items-start md:items-center gap-4 text-sm">
              <button className="bg-red-600 text-white px-4 py-3 rounded-3xl font-semibold hover:bg-red-700 transition-colors flex items-center justify-center shadow-lg">
                Get a Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button className="border-2 border-white text-white px-4 py-3 rounded-3xl font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm">
                View Products
              </button>
            </div>
          </AnimatedSection>
          <div

            className="max-w-4xl mx-auto hidden lg:block"
          >
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl py-4 px-6">
              <div className="flex items-center justify-center gap-6">
                <div className="text-center">
                  <div className="text-xl font-bold text-red-600 mb-2">
                    20+
                  </div>
                  <div className="text-gray-600 text-base">
                    Years Experience
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-red-600 mb-2">
                    High‑Grade
                  </div>
                  <div className="text-gray-600 text-base">
                    Aluminium & CRC
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-red-600 mb-2">
                    MSME
                  </div>
                  <div className="text-gray-600 text-base">Certified</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-red-600 mb-2">
                    100%
                  </div>
                  <div className="text-gray-600 text-base">Make in India</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}