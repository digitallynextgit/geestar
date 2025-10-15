"use client";

import {
  Building2,
  Hospital,
  FlaskConical,
  Train,
  ShoppingBag,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import Image from "next/image";

// Available banner images for industries (placed under public/images/banners/industry)
const industryImages = ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"];

const industries = [
  {
    icon: Building2,
    title: "HVAC & Air Conditioning Contractors",
    description:
      "Comprehensive air distribution solutions for commercial and residential HVAC systems with precision-engineered diffusers and dampers.",
    applications: [
      "Office Buildings",
      "Shopping Centers",
      "Residential Complexes",
      "Industrial Facilities",
    ],
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Hospital,
    title: "Hospitals & Clean Rooms",
    description:
      "Critical air management systems for healthcare facilities requiring sterile environments and precise air flow control.",
    applications: [
      "Operating Theaters",
      "ICU Units",
      "Laboratory Clean Rooms",
      "Pharmaceutical Manufacturing",
    ],
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Building2,
    title: "Public Infrastructure & Government Buildings",
    description:
      "Reliable air distribution systems for government facilities, public buildings, and infrastructure projects.",
    applications: [
      "Government Offices",
      "Court Houses",
      "Municipal Buildings",
      "Public Libraries",
    ],
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: FlaskConical,
    title: "Pharmaceutical Laboratories",
    description:
      "Specialized air handling solutions for pharmaceutical labs requiring contamination control and regulatory compliance.",
    applications: [
      "Research Labs",
      "Quality Control Labs",
      "Production Facilities",
      "Testing Centers",
    ],
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Train,
    title: "Metro & Airport Terminals",
    description:
      "High-capacity air distribution systems for transportation hubs handling large volumes of passengers.",
    applications: [
      "Metro Stations",
      "Airport Terminals",
      "Railway Stations",
      "Bus Terminals",
    ],
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: ShoppingBag,
    title: "Commercial Complexes",
    description:
      "Efficient air management solutions for retail spaces, malls, and commercial developments.",
    applications: [
      "Shopping Malls",
      "Retail Stores",
      "Food Courts",
      "Entertainment Centers",
    ],
    color: "bg-primary/10 text-primary",
  },
];

export default function Industries() {
  return (
    <div className="min-h-screen ">
      {/* Hero Section */}
      <AnimatedSection animation="fadeInUp">
        <section className="bg-[#F3EBE0] h-[100vh] pt-48 rounded-3xl my-2 mx-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Industries We <span className="text-primary">Serve</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-900 mb-8 max-w-3xl mx-auto">
                Delivering tailored air-management solutions across key sectors
                with precision engineering and industry expertise
              </p>
            </div>
            <Image
              src="/images/banners/industry.webp"
              alt="About GEE STAR"
              width={1200}
              height={100}
              className="w-[30vw] h-full ml-[25vw]"
            />
          </div>
        </section>
      </AnimatedSection>

      {/* Industries Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-6xl font-semibold text-gray-900 mb-4">
                Specialized Solutions for Every Sector
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our expertise spans across diverse industries, each with unique
                air distribution requirements and regulatory standards
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1  gap-8">
            {industries.map((industry, index) => (
              <AnimatedSection key={index} animation="fadeInUp">
                <div className="bg-white rounded-3xl border flex lg:flex-row flex-col items-center border-gray-300 transition-all duration-300 p-12 h-[50vh] gap-10">
                  <Image
                    src={`/images/banners/industry/${industryImages[index % industryImages.length]}`}
                    alt={industry.title}
                    width={1200}
                    height={100}
                    className="lg:w-[40%] w-full rounded-3xl"
                  />

                  <div className="flex flex-col lg:w-[60%] w-full">

                    <h3 className="text-5xl leading-16 font-semibold text-gray-900 mb-4">
                      {industry.title}
                    </h3>
                    <p className="text-gray-600 ">{industry.description}</p>
                    <div></div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>



    </div>
  );
}
