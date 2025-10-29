"use client";

import React from "react";
import { Phone, Mail } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export default function CTASection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection animation="scaleIn">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Ready for Precision Air Distribution Solutions?
          </h2>
          <p className="text-xl text-red-600 mb-8 max-w-3xl mx-auto">
            Get in touch with our experts today for custom air distribution
            products tailored to your project needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center">
              <Phone className="mr-2 w-5 h-5" />
              Call +91 98187 45945
            </button>
            <button className="border-2 border-red-500 text-red-500 px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors flex items-center justify-center">
              <Mail className="mr-2 w-5 h-5" />
              Get Quote
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}