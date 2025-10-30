"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Fan, Wind, Target, Compass, Sparkles, LayoutPanelLeft, Gauge, Settings } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

// Map product types to actual image filenames in public/images/products
const imageByType: Record<string, string> = {
  circular: "2.webp",
  jet: "8.webp",
  spot: "5.webp",
  eyeball: "9.webp",
  pan: "4.webp",
  perforated: "platediff.jpg",
  plate: "3.webp",
  exhaust: "7.webp",
  control: "damper.jpg",
};

export default function ProductSection() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const products = [
    {
      title: "Circular Diffusers",
      description: "Uniform 360° air throw, ceiling-hugging swirl design with removable core.",
      icon: <Fan className="w-6 h-6 text-primary" />,
      type: "circular"
    },
    {
      title: "Jet Diffusers",
      description: "Long-throw, high-velocity airflow ideal for large spaces.",
      icon: <Wind className="w-6 h-6 text-primary" />,
      type: "jet"
    },
    {
      title: "Spot Diffusers",
      description: "Precise local cooling—compact & adjustable.",
      icon: <Target className="w-6 h-6 text-primary" />,
      type: "spot"
    },
    {
      title: "Eye-Ball Type Diffusers",
      description: "360° directional control, ideal for clean-rooms and labs.",
      icon: <Compass className="w-6 h-6 text-primary" />,
      type: "eyeball"
    },
    {
      title: "Pan Diffusers",
      description: "Pan pattern air distribution with aesthetic appeal.",
      icon: <Sparkles className="w-6 h-6 text-primary" />,
      type: "pan"
    },
    {
      title: "Round Plaque Diffuser",
      description: "Multi-directional airflow through precision perforations.",
      icon: <LayoutPanelLeft className="w-6 h-6 text-primary" />,
      type: "plate"
    },
    {
      title: "Exhaust Diffusers",
      description: "Ideal for exhaust systems, providing uniform airflow.",
      icon: <Gauge className="w-6 h-6 text-primary" />,
      type: "exhaust"
    },
        {
      title: "Volume Control Dampers",
      description: "Precise airflow control with manual or motorized operation.",
      icon: <Settings className="w-6 h-6 text-primary" />,
      type: "control"
    },

    // {
    //   title: "Pressure Relief Dampers",
    //   description: "Automatic pressure regulation for system protection.",
    //   icon: <Gauge className="w-6 h-6 text-primary" />,
    //   type: "damper"
    // },

  ];

  // Map homepage product types to dynamic product slugs
  const slugByType: Record<string, string> = {
    circular: "circular",
    jet: "jet",
    spot: "spot",
    eyeball: "eyeball",
    swirl: "pan",
    perforated: "plate",
    damper: "butterfly",
    control: "damper",
  };

  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-16 flex lg:flex-row flex-col justify-between items-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
              Our Product Range
            </h2>
            <p className="text-sm text-black font-semibold max-w-sm text-end">
              Comprehensive air distribution solutions crafted from high-grade
              aluminium and CRC sheets
            </p>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <AnimatedSection
              key={index}
              animation="scaleIn"
              delay={index * 0.1}
            >
              <Link href={`/products/${slugByType[product.type] ?? product.type}`}
                className="block h-full"
              >
                <div
                  className="app-card bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-500 ease-out border h-full cursor-pointer transform hover:scale-105 relative overflow-hidden group"
                  onMouseEnter={() => setHoveredProduct(index)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                {/* Background Moving Text */}
                <div className="absolute inset-0 flex items-center pointer-events-none z-0 overflow-hidden">
                  <div className={`flex whitespace-nowrap transition-opacity duration-700 ease-in-out ${hoveredProduct === index ? 'animate-scroll opacity-100' : 'opacity-0'}`}>
                    <h3 className="text-4xl font-bold text-gray-300/50 mr-8">
                      {product.title}
                    </h3>
                    <h3 className="text-4xl font-bold text-gray-300/50 mr-8">
                      {product.title}
                    </h3>
                    <h3 className="text-4xl font-bold text-gray-300/50 mr-8">
                      {product.title}
                    </h3>
                  </div>
                </div>

                {/* Product Image */}
                <div className="relative mb-4 z-10 transition-transform duration-400 ease-out group-hover:translate-y-[-2px]">
                  <Image
                    src={`/images/products/${imageByType[product.type] ?? "platediff.jpg"}`}
                    alt={product.title}
                    width={800}
                    height={600}
                    className="w-full h-56 object-contain rounded-lg"
                    priority={index < 4}
                  />
                </div>

                <div className="py-2 transition-all duration-300 ease-out group-hover:scale-110">
                  {product.icon}
                </div>
                <h3 className="text-xl font-bold text-black mb-4 mr-8">
                  {product.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm transition-colors duration-300 ease-out group-hover:text-gray-800 app-card-body">
                  {product.description}
                </p>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}