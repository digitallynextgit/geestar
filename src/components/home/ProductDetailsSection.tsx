"use client";

import React from "react";
import Image from "next/image";
import { 
  Fan, Wind, Target, Compass, Sparkles, LayoutPanelLeft, Gauge, Settings,
  CheckCircle, ArrowRight, Palette, Ruler, Building, Quote
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

// Product image mapping
export const productImages: Record<string, string> = {
  circular: "/images/products/cir.jpg",
  spot: "/images/products/spotdiff.jpg",
  airshower: "/images/products/airshower.jpg",
  jet: "/images/products/jetdiff.jpg",
  eyeball: "/images/products/eyeballdiff.jpg",
  pan: "/images/products/pandiff.jpg",
  plate: "/images/products/platediff.jpg",
  exhaust: "/images/products/exhaustvaluse.jpg",
  damper: "/images/products/damper.jpg",
  butterfly: "/images/products/butterflydamper.jpg",
  spigot: "/images/products/ductadaptor.jpg",
};

// Detailed product information aligned to provided copy
export const productDetails = {
  circular: {
    title: "Circular Diffuser",
    tagline: "Uniform Air Distribution for Modern HVAC Systems",
    description:
      "The Geestar Round Diffuser is designed for efficient and uniform 360° air distribution in AC and ventilation systems. Its multi-ring circular design spreads air evenly in all directions, maintaining consistent airflow and temperature balance.",
    icon: <Fan className="w-6 h-6 text-primary" />,
    features: [
      "360° uniform air distribution for optimum air mixing",
      "Removable core for easy installation and maintenance",
      "Compatible with round collars or ducts",
      "High-grade aluminium construction",
      "Powder-coated finish for durability and corrosion resistance",
    ],
    specifications: {
      Material: "16/18 gauge aluminium sheet",
      Mounting: "Ceiling or duct",
      "Noise Level": "Low",
      Finish: "Powder coated available",
    },
    applications: ["Ceiling mounting", "Duct mounting", "HVAC supply outlets"],
    finishOptions: [
      { name: "Powder Coat White", description: "Durable white coating" },
      { name: "Powder Coat Black", description: "Sleek black finish" },
      { name: "Mill Finish", description: "Natural aluminium" },
    ],
    sizeRanges: {
      standard: [
        "150 mm",
        "200 mm",
        "250 mm",
        "300 mm",
        "375 mm",
        "400 mm",
        "450 mm",
      ],
      custom: "Custom sizes available on request",
    },
  },
  spot: {
    title: "Spot Diffuser",
    tagline: "Focused Air Throw for High-Volume Spaces",
    description:
      "Engineered for environments that require long air throw and spot cooling. Funnel-shaped design allows focused high-velocity airflow, ideal for large spaces.",
    icon: <Target className="w-6 h-6 text-primary" />,
    features: [
      "Long-distance air throw for targeted cooling",
      "Adjustable ball up to 45°",
      "Smooth rotation for directional control",
      "Aluminium body with powder-coated finish",
      "Optional GI sheet butterfly damper",
    ],
    specifications: {
      Material: "16/18 gauge aluminium sheet",
      "Nozzle Adjustment": "Up to 45°",
      Finish: "Powder coated available",
      "75 mm": "Inlet 55 mm, Outlet 35 mm",
      "100 mm": "Inlet 84 mm, Outlet 55 mm",
      "200 mm": "Inlet 171 mm, Outlet 100 mm",
      "300 mm": "Inlet 256 mm, Outlet 163 mm",
      "400 mm": "Inlet 366 mm, Outlet 234 mm",
    },
    applications: ["Industrial spaces", "Large halls", "HVAC supply"],
    finishOptions: [
      { name: "Powder Coat White", description: "Durable white coating" },
      { name: "Powder Coat Black", description: "Sleek black finish" },
      { name: "Mill Finish", description: "Natural aluminium" },
    ],
    sizeRanges: {
      standard: ["75 mm", "100 mm", "200 mm", "300 mm", "400 mm"],
      custom: "Custom sizes available on request",
    },
  },
  airshower: {
    title: "Air Shower",
    tagline: "Precision Airflow for Cleanroom Environments",
    description:
      "Designed for cleanrooms and controlled environments where high-velocity, contamination-free airflow is essential. Equipped with Spot Diffuser nozzles and sturdy outer mounting frame.",
    icon: <Wind className="w-6 h-6 text-primary" />,
    features: [
      "High-velocity air throw with pinpoint accuracy",
      "Funnel-type nozzle design for controlled flow",
      "Aluminium or CRC sheet outer frame",
      "Durable, corrosion-resistant finish",
    ],
    specifications: {
      Use: "High-velocity air for cleanrooms and tunnels",
      "Nozzle Adjustment": "Up to 45°",
      Material: "Aluminium sheet",
      Finish: "Powder coated or chrome plated",
    },
    applications: ["Cleanrooms", "Tunnels", "Decontamination entries"],
    finishOptions: [
      { name: "Powder Coat", description: "Durable coating" },
      { name: "Chrome Plated", description: "Corrosion-resistant premium finish" },
    ],
    sizeRanges: {
      standard: [],
      custom: "Standard & Custom configurations available on request",
    },
  },
  jet: {
    title: "Jet Diffuser",
    tagline: "High-Velocity Air Throw for Large Volumes",
    description:
      "High-performance outlet designed to handle large air volumes at long distances. Unique triple-cone design enables controlled, reversible airflow for long or short throws.",
    icon: <Wind className="w-6 h-6 text-primary" />,
    features: [
      "Unique triple-cone design for adjustable air throw",
      "Reversible core for long or short range distribution",
      "Ideal for wall or ceiling mounting",
      "Robust aluminium body with powder-coated finish",
    ],
    specifications: {
      Material: "16/18 gauge aluminium sheet",
      Mounting: "Wall mounting",
      Throw: "Long throw",
      Finish: "Powder coated available",
    },
    applications: ["Long-throw applications", "Large spaces", "Walls"],
    finishOptions: [
      { name: "Powder Coat White", description: "Durable white coating" },
      { name: "Powder Coat Black", description: "Sleek black finish" },
      { name: "Mill Finish", description: "Natural aluminium" },
    ],
    sizeRanges: {
      standard: ["250 mm", "315 mm", "380 mm"],
      custom: "Custom sizes available on request",
    },
  },
  eyeball: {
    title: "Eye-Ball Type Diffuser",
    tagline: "Directional Airflow with Maximum Coverage",
    description:
      "Built for long-distance air throw with minimal noise. Rotatable ball core allows directional control and high performance in large spaces.",
    icon: <Compass className="w-6 h-6 text-primary" />,
    features: [
      "360° rotatable ball design",
      "Ideal for large-volume air delivery",
      "Aluminium construction with powder coating",
      "Low-noise operation",
    ],
    specifications: {
      Material: "16/18 gauge aluminium sheet",
      "Noise Level": "Low",
      "Adjustment": "Up to 35°",
      Finish: "Powder coated available",
    },
    applications: ["Clean rooms", "Laboratories", "Long-throw zones"],
    finishOptions: [
      { name: "Powder Coat White", description: "Durable white coating" },
      { name: "Powder Coat Black", description: "Sleek black finish" },
      { name: "Mill Finish", description: "Natural aluminium" },
    ],
    sizeRanges: {
      standard: ["200 mm", "275 mm", "315 mm", "400 mm"],
      custom: "Custom sizes available on request",
    },
  },
  pan: {
    title: "Pan Diffuser",
    tagline: "Adjustable Airflow for Variable Conditions",
    description:
      "Designed for areas requiring variable air control. Its rotatable front disc allows users to adjust airflow volume as per environmental needs. Built from 1.6 mm high-grade aluminium for precision and strength.",
    icon: <Fan className="w-6 h-6 text-primary" />,
    features: [
      "Adjustable front disc for air volume control",
      "Smooth operation and high accuracy",
      "Durable aluminium construction",
      "Powder-coated finish for longevity",
    ],
    specifications: {
      Material: "16/18 gauge aluminium sheet",
      Feature: "Rotatable front disc",
      Distribution: "Equal volume in all directions",
      Finish: "Powder coated available",
    },
    applications: ["Office cabins and labs", "Theatres and conference rooms", "Controlled environment spaces"],
    finishOptions: [
      { name: "Powder Coat", description: "Durable coating" },
      { name: "Mill Finish", description: "Natural aluminium" },
    ],
    sizeRanges: {
      standard: ["150 mm", "200 mm", "250 mm"],
      custom: "Custom sizes available on request",
    },
  },
  plate: {
    title: "Round Plaque Diffuser",
    tagline: "Ceiling-Mounted Diffuser for Even Airflow",
    description:
      "Offers uniform 360° air distribution similar to a round diffuser but features a flat front plate for aesthetic appeal. Made with high-grade aluminium, its removable core allows easy cleaning and duct maintenance.",
    icon: <LayoutPanelLeft className="w-6 h-6 text-primary" />,
    features: [
      "360° balanced air distribution",
      "Smooth, single-plane aluminium faceplate",
      "Removable core for easy duct access",
      "Durable powder-coated surface",
    ],
    specifications: {
      Material: "16/18 gauge aluminium sheet",
      Distribution: "Equal volume in all directions",
      Finish: "Powder coated available",
    },
    applications: ["Offices and retail spaces", "Conference halls and hospitals", "High-end architectural ceilings"],
    finishOptions: [
      { name: "Powder Coat", description: "Durable coating" },
      { name: "Mill Finish", description: "Natural aluminium" },
    ],
    sizeRanges: {
      standard: [
        "150 mm",
        "200 mm",
        "250 mm",
        "300 mm",
        "375 mm",
        "400 mm",
        "450 mm",
      ],
      custom: "Custom sizes available on request",
    },
  },
  exhaust: {
    title: "Exhaust Valve",
    tagline: "Compact Air Exhaust for Efficient Ventilation",
    description:
      "The Geestar Exhaust Valve offers efficient air exhaust in compact spaces such as washrooms and utility rooms. Designed with a rotatable central disc, it allows precise control over airflow and complete shutoff to prevent leakage. Available in Aluminium, CRC, or ABS plastic for strength, lightweight performance, and long life.",
    icon: <Gauge className="w-6 h-6 text-primary" />,
    features: [
      "Adjustable center disc for precise airflow control",
      "Sealed closure to prevent air leakage",
      "Rust-resistant and easy to clean",
      "Available in multiple material options",
    ],
    specifications: {
      Material: "22/23 gauge CRC sheet",
      Finish: "Chrome coated and powder coated available",
    },
    applications: ["Washrooms and toilets", "Small ventilation ducts", "Kitchens and service areas"],
    finishOptions: [
      { name: "Chrome Plated", description: "Corrosion-resistant finish" },
      { name: "Powder Coat", description: "Durable color coating" },
    ],
    sizeRanges: {
      standard: ["100 mm", "125 mm", "150 mm", "200 mm"],
      custom: "",
    },
  },
  damper: {
    title: "Damper (Single Flap)",
    tagline: "Simple and Reliable Airflow Regulation",
    description:
      "Provides effective air volume control between multiple ducts. Built from high-quality GI sheet, it features a single internal blade operated through an external lever for smooth airflow adjustment.",
    icon: <Settings className="w-6 h-6 text-primary" />,
    features: [
      "Single blade mechanism for simple control",
      "Lever-based external operation",
      "Robust and corrosion-resistant GI body",
      "Long service life and low maintenance",
    ],
    specifications: {
      Type: "Single flap damper",
      Material: "GI sheet",
    },
    applications: ["Air conditioning and ventilation ducts", "HVAC balancing and zoning", "Industrial ducting networks"],
    finishOptions: [
      { name: "Galvanized", description: "Corrosion-resistant GI" },
      { name: "Powder Coat", description: "Optional color coating" },
    ],
    sizeRanges: {
      standard: [],
      custom: "100 mm to 450 mm diameter",
    },
  },
  butterfly: {
    title: "Butterfly Damper (Two Flap)",
    tagline: "Precision Air Control with Dual Flap Mechanism",
    description:
      "Provides fine control over air supply in HVAC ducts. Constructed from high-grade GI sheet, it features a gear system enabling smooth opening and closing via an external screwdriver.",
    icon: <Settings className="w-6 h-6 text-primary" />,
    features: [
      "Dual flap design for precision control",
      "Operated via external screw mechanism",
      "Rustproof GI sheet body",
      "Compatible with multiple diffusers",
    ],
    specifications: {
      Type: "Two flap butterfly damper",
      Compatibility: "Circular, Jet, Spot, Eye-Ball diffusers",
      Material: "GI sheet",
    },
    applications: ["Circular, jet, spot, and eyeball diffusers", "HVAC systems requiring variable air control"],
    finishOptions: [
      { name: "Galvanized", description: "Corrosion-resistant GI" },
      { name: "Powder Coat", description: "Optional color coating" },
    ],
    sizeRanges: {
      standard: [],
      custom: "100 mm to 450 mm diameter",
    },
  },
  spigot: {
    title: "Duct Adaptor (Spigot)",
    tagline: "Reliable Duct Connectivity and Airflow Support",
    description:
      "Ensures a secure connection between GI ducts and flexible ducts. Manufactured from CRC sheet and zinc plated to prevent corrosion, it guarantees strength and long service life.",
    icon: <Ruler className="w-6 h-6 text-primary" />,
    features: [
      "Zinc-plated CRC sheet construction",
      "Rustproof and durable design",
      "Provides airtight duct connection",
      "Easy installation and maintenance",
    ],
    specifications: {
      Use: "Connect GI duct to flexible duct",
      Material: "CRC sheet",
      Finish: "Zinc plated",
    },
    applications: ["HVAC duct networks", "Industrial ventilation systems", "Commercial air distribution lines"],
    finishOptions: [
      { name: "Zinc Plated", description: "Corrosion protection" },
    ],
    sizeRanges: {
      standard: [],
      custom: "75 mm to 400 mm diameter",
    },
  },
};

// Product Image Viewer Component
function ProductImageViewer({ productType }: { productType: string }) {
  const src = productImages[productType] || "/images/products/cir.jpg";
  return (
    <div className="w-full h-64 rounded-lg overflow-hidden bg-white">
      <div className="relative w-full h-64">
        <Image
          src={src}
          alt={productType}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain"
        />
      </div>
    </div>
  );
}

// Product Detail Card Component
function ProductDetailCard({ productType }: { productType: string }) {
  const product = productDetails[productType as keyof typeof productDetails];
  if (!product) return null;

  return (
    <div id={productType} className="bg-white rounded-2xl overflow-hidden border border-gray-300">
      {/* Header with Image and CTA */}
      <div className="bg-gradient-to-br from-secondary/10 to-secondary/20 p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              {product.icon}
              <h2 className="text-3xl font-bold text-gray-900">{product.title}</h2>
            </div>
            <p className="text-lg text-gray-600 mb-6">{product.description}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/quote">
                <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center gap-2">
                  <Quote className="w-5 h-5" />
                  Get a Quote
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <Link href={`/products/${productType}`}>
                <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-secondary/20 transition-colors flex items-center gap-2">
                  View Full Details
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>
          <div>
            <ProductImageViewer productType={productType} />
          </div>
        </div>
      </div>

      {/* Full Content Sections */}
      <div className="p-8 space-y-12">
        {/* Specifications */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <Ruler className="w-5 h-5 text-primary" />
            <h3 className="text-2xl font-semibold text-gray-900">Specifications</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{key}</h4>
                <p className="text-gray-600">{value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Applications */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <Building className="w-5 h-5 text-primary" />
            <h3 className="text-2xl font-semibold text-gray-900">Applications</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.applications.map((application, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-secondary/10 rounded-lg">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-gray-800">{application}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Finishes */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <Palette className="w-5 h-5 text-primary" />
            <h3 className="text-2xl font-semibold text-gray-900">Finishes</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.finishOptions.map((finish, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                <h4 className="font-semibold text-gray-900 mb-2">{finish.name}</h4>
                <p className="text-gray-600">{finish.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sizes */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <Settings className="w-5 h-5 text-primary" />
            <h3 className="text-2xl font-semibold text-gray-900">Sizes</h3>
          </div>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Standard Sizes</h4>
              <div className="flex flex-wrap gap-3">
                {product.sizeRanges.standard.map((size, index) => (
                  <span key={index} className="bg-secondary/20 text-secondary px-4 py-2 rounded-full font-medium">
                    {size}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-6">
              <h4 className="font-semibold text-secondary mb-2">Custom Sizes Available</h4>
              <p className="text-secondary">{product.sizeRanges.custom}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function ProductDetailsSection() {
  const products = [
    "circular",
    "spot",
    "airshower",
    "jet",
    "eyeball",
    "pan",
    "plate",
    "exhaust",
    "damper",
    "butterfly",
    "spigot",
  ];

  return (
    <section className="">
      <div className="">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Detailed Product <span className="text-primary">Specifications</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive specifications, applications, and customization options for all our air distribution products.
            </p>
          </div>
        </AnimatedSection>

        <div className="space-y-16">
          {products.map((productType, index) => (
            <AnimatedSection
              key={productType}
              animation="fadeInUp"
              delay={index * 0.1}
            >
              <ProductDetailCard productType={productType} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}