"use client";

import React from "react";
import Image from "next/image";
import { Clock, Shield, CheckCircle, Award, ArrowLeft, Home as HomeIcon, Menu } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const WhyImages = ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"];
export default function WhyChooseSection() {
  const whyChooseUs = [
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "20+ Years Expertise",
      description: "Two decades of precision in air distribution solutions.",
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "High-Grade Materials",
      description: "Premium aluminium & CRC with corrosion-resistant finishes.",
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-primary" />,
      title: "Custom & On-Time",
      description: "Tailored solutions delivered when you need them.",
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: "Make in India",
      description: "MSME/Udyam Registered with sustainability commitment.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
              Why Choose GEE STAR?
            </h2>
            <p className="text-sm text-gray-600 max-w-xl mx-auto">
              Two decades of expertise • High-Grade Materials • Custom &
              On-Time • Make in India • MSME/Udyam Registered
            </p>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyChooseUs.map((feature, index) => {
            return (
              <AnimatedSection
                key={index}
                animation="fadeInUp"
                delay={index * 0.15}
                className="relative"
              >
                <div className="relative p-6 h-120">
                  {/* Background Image */}
                  <Image
                    src="/images/why/rec.webp"
                    alt="rec"
                    fill
                    className=""
                  />

                  {/* White Card ABOVE */}
                  <div className="relative z-10 rounded-3xl p-6 h-full shadow-lg border-4 border-black flex flex-col justify-between bg-white">
                    <div className="flex flex-col justify-between">
                      <div className="flex justify-start mb-4">
                        {feature.icon}
                      </div>
                      <h3 className="text-2xl font-semibold mb-3">
                        {feature.title}
                      </h3>
                      <p className="leading-relaxed text-sm text-right">
                        {feature.description}
                      </p>
                     <Image
                    src={`/images/home/${WhyImages[index % WhyImages.length]}`}
                    alt={feature.title}
                    width={1200}
                    height={100}
                    className="lg:w-[100%] object-cover rounded-2xl"
                  />
                    </div>
                    <div className="flex justify-between space-x-4">
                      {/* Back Icon */}
                      <button className="p-2 rounded-full transition">
                        <ArrowLeft className="w-5 h-5 text-primary" />
                      </button>

                      {/* Home Icon */}
                      <button className="p-2 rounded-full transition">
                        <HomeIcon className="w-5 h-5 text-red-700" />
                      </button>

                      {/* Menu Icon */}
                      <button className="p-2 rounded-full transition">
                        <Menu className="w-5 h-5 text-red-700" />
                      </button>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}