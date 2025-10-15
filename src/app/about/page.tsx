"use client";

import React from "react";
import { Users, Award, Globe, Clock } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import Image from "next/image";

export default function About() {
  const differentiators = [
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "Two Decades of Expertise",
      description:
        "Industrial, commercial & clean-room HVAC solutions since 2000",
    },
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "Make in India",
      description:
        "Committed to sustainability and local manufacturing excellence",
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: "MSME/Udyam Certified",
      description: "Strict internal QC & component testing protocols",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#F3EBE0] pt-40 rounded-3xl my-2 mx-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center">

          <AnimatedSection animation="fadeInUp">
            <div className="text-center flex flex-col justify-center items-center l p-6">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                About <span className="text-primary">GEE STAR</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Continuing a legacy of precision, quality & innovative air
                distribution solutions since 2000
              </p>
            </div>
            <Image
              src="/images/banners/about.webp"
              alt="About GEE STAR"
              width={1200}
              height={100}
              className="w-full h-full"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Our Legacy & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-center items-center text-center">
            <AnimatedSection
              animation="fadeInLeft"
              className="max-w-[50vw] mx-auto mb-10"
            >
              <h2 className="text-3xl md:text-6xl font-semibold text-gray-900 mb-6">
                Our Legacy & Vision
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                GEE STAR began in 2000 under Late Shri Mohan Singh Ji (35+ years with Blue Star India & GECO, Dubai),
                continuing a legacy of precision, quality & innovative air distribution solutions.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fadeInRight" delay={0.2}>
              <div>
                <div className="flex flex-col  lg:flex-row justify-between items-stretch gap-6">
                  {[
                    { label: "Established", value: "2000" },
                    { label: "Experience", value: "35+ Years" },
                    { label: "Make in India", value: "100%" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex-1 flex flex-col bg-background justify-between text-left bg-soft rounded-2xl p-8 min-h-[300px] min-w-[250px]"
                    >
                      <div className="text-gray-900 text-lg font-semibold">
                        {item.label}
                      </div>
                      <div className="text-5xl font-semibold text-primary mb-2">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Differentiators */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-6xl font-semibold text-gray-900 mb-4">
                Our Differentiators
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                What sets GEE STAR apart in the air distribution industry
              </p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3  gap-8 ">
            {differentiators.map((item, index) => (
              <AnimatedSection
                key={index}
                animation="scaleIn"
                delay={index * 0.15}
              >
                <div className=" p-6  text-left h-full gap-3 flex flex-col">
                  <div className="flex mb-4">{item.icon}</div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <div className="border-3 border-gray-400 rounded-3xl w-[30%]" />
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="fadeInLeft">
              <div className=" rounded-2xl  text-white">
                <Image
                  src="/images/banners/leader.webp"
                  alt="Leadership"
                  width={500}
                  height={300}
                  className="w-full h-auto rounded-2xl"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection animation="fadeInRight" delay={0.2}>
              <h2 className="text-3xl md:text-6xl font-semibold text-gray-900 mb-6">
                Leadership
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                With engineering roots and international exposure, our
                leadership brings deep domain knowledge plus robust vendor
                experience across public and private sectors.
              </p>

            </AnimatedSection>
          </div>
        </div>
      </section>

    </div>
  );
}
