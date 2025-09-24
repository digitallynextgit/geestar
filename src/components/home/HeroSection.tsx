"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export default function HeroSection() {
  return (
    <section className="max-w-[95vw] mx-auto">
      <div className="px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-red-50 to-red-100 h-[90vh] pt-32 rounded-3xl">
        <div className="grid grid-cols-1 gap-12 items-center max-w-7xl mx-auto">
          <AnimatedSection animation="fadeInLeft">
            <h1 className="text-4xl md:text-5xl font-bold leading-14 text-center text-gray-900 mb-6">
              Delivering Precision in
              <span className="text-red-600">
                <br /> Air Distribution
              </span>
              <br />
              Products Since 2000
            </h1>
            <p className="text-md text-gray-800 mb-8 leading-relaxed text-center max-w-3xl mx-auto">
              Trusted by HVAC contractors, clean-room integrators &
              infrastructure developers for premium air distribution solutions
              across India.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-sm">
              <button className="bg-red-600 text-white px-4 py-3 rounded-3xl font-semibold hover:bg-red-700 transition-colors flex items-center justify-center">
                Get a Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button className="border-2 border-red-600 text-red-600 px-4 py-3 rounded-3xl font-semibold hover:bg-red-50 transition-colors">
                View Products
              </button>
            </div>
          </AnimatedSection>
          <AnimatedSection
            animation="fadeInRight"
            delay={0.2}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-3xl shadow-2xl py-4 px-6">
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
                    500+
                  </div>
                  <div className="text-gray-600 text-base">
                    Projects Delivered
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
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}