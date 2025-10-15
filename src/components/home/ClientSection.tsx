"use client";

import React from "react";
import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";

export default function ClientSection() {
  const clients = [
    { name: "Systemair India Pvt Ltd", logo: "/images/clients/systemair.webp" },
    {
      name: "Manatec Electronics Pvt Ltd",
      logo: "/images/clients/manatec.webp",
    },
    {
      name: "Manatec Electronics Pvt Ltd",
      logo: "/images/clients/manatec.webp",
    },
    {
      name: "Tristar Aerodynamics Pvt Ltd",
      logo: "/images/clients/tristar.webp",
    },
  ];

  return (
    <section className="py-20 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-12">
            <p className="text-gray-800 font-medium text-4xl">
              Trusted by Leading Companies
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
            {clients.map((client, index) => (
              <div key={index} className="text-center">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={150}
                  height={150}
                  className="bg-secondary/80 rounded-3xl p-4"
                />
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}