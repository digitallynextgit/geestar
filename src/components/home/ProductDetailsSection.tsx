"use client";

import React, { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, useGLTF } from "@react-three/drei";
import * as THREE from 'three';
import { 
  Fan, Wind, Target, Compass, Sparkles, LayoutPanelLeft, Gauge, Settings,
  CheckCircle, ArrowRight, Palette, Ruler, Building, Quote
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

// Product-specific 3D model configurations
const productConfigs = {
  circular: {
    modelPath: '/3d/CeilingDiffuser.glb',
    scale: { base: 2.8, hover: 3.0 },
    rotation: { 
      base: [0, 30, 30], 
      hover: [0.3, 0.2, 0] 
    },
    position: [0, -0.3, 0],
    autoRotateSpeed: { base: 0, hover: 0 }
  },
  jet: {
    modelPath: '/3d/CeilingDiffuser.glb',
    scale: { base: 2.8, hover: 3.1 },
    rotation: { 
      base: [0.2, 0, 0], 
      hover: [0.3, 0.2, 0] 
    },
    position: [0, -0.3, 0],
    autoRotateSpeed: { base: 1.5, hover: 5 }
  },
  spot: {
    modelPath: '/3d/CeilingDiffuser.glb',
    scale: { base: 3.0, hover: 3.3 },
    rotation: { 
      base: [-0.1, 0, 0], 
      hover: [0.1, -0.1, 0.1] 
    },
    position: [0, -0.4, 0],
    autoRotateSpeed: { base: 0.8, hover: 3 }
  },
  linear: {
    modelPath: '/3d/CeilingDiffuser.glb',
    scale: { base: 2.5, hover: 2.8 },
    rotation: { 
      base: [0, 0.3, 0], 
      hover: [0.2, 0.5, 0] 
    },
    position: [0, -0.2, 0],
    autoRotateSpeed: { base: 2, hover: 6 }
  }
};

// Detailed product information
const productDetails = {
  circular: {
    title: "Circular Diffusers",
    description: "Uniform 360° air throw, ceiling-hugging swirl design with removable core.",
    icon: <Fan className="w-6 h-6 text-primary" />,
    specifications: {
      "Air Flow Range": "50-2000 CFM",
      "Neck Diameter": "4\", 6\", 8\", 10\", 12\"",
      "Face Size": "6\", 8\", 10\", 12\", 14\", 16\"",
      "Throw Distance": "6-15 feet",
      "Pressure Drop": "0.02-0.15 in. w.g.",
      "Material": "High-grade Aluminium/CRC Steel"
    },
    applications: [
      "Office Buildings & Corporate Spaces",
      "Retail Stores & Shopping Centers", 
      "Hotels & Hospitality",
      "Residential HVAC Systems",
      "Conference Rooms & Meeting Halls"
    ],
    finishOptions: [
      { name: "Mill Finish", description: "Natural aluminium finish, cost-effective" },
      { name: "Powder Coat White", description: "Durable white coating, corrosion resistant" },
      { name: "Powder Coat Black", description: "Sleek black finish for modern interiors" },
      { name: "Custom RAL Colors", description: "Any RAL color to match your design" }
    ],
    sizeRanges: {
      standard: ["6\"", "8\"", "10\"", "12\"", "14\"", "16\""],
      custom: "Custom sizes available from 4\" to 24\" diameter"
    }
  },
  jet: {
    title: "Jet Diffusers",
    description: "Long-throw, high-velocity airflow ideal for large spaces.",
    icon: <Wind className="w-6 h-6 text-primary" />,
    specifications: {
      "Air Flow Range": "100-5000 CFM",
      "Neck Diameter": "6\", 8\", 10\", 12\", 14\", 16\"",
      "Face Size": "8\", 10\", 12\", 14\", 16\", 18\", 20\"",
      "Throw Distance": "15-40 feet",
      "Pressure Drop": "0.05-0.25 in. w.g.",
      "Material": "High-grade Aluminium/CRC Steel"
    },
    applications: [
      "Large Industrial Facilities",
      "Warehouses & Distribution Centers",
      "Sports Complexes & Gymnasiums",
      "Airport Terminals & Transportation Hubs",
      "High-Ceiling Commercial Spaces"
    ],
    finishOptions: [
      { name: "Mill Finish", description: "Natural aluminium finish, cost-effective" },
      { name: "Powder Coat White", description: "Durable white coating, corrosion resistant" },
      { name: "Powder Coat Black", description: "Sleek black finish for modern interiors" },
      { name: "Custom RAL Colors", description: "Any RAL color to match your design" }
    ],
    sizeRanges: {
      standard: ["8\"", "10\"", "12\"", "14\"", "16\"", "18\"", "20\""],
      custom: "Custom sizes available from 6\" to 30\" diameter"
    }
  },
  spot: {
    title: "Spot Diffusers",
    description: "Precise local cooling—compact & adjustable.",
    icon: <Target className="w-6 h-6 text-primary" />,
    specifications: {
      "Air Flow Range": "25-800 CFM",
      "Neck Diameter": "3\", 4\", 5\", 6\", 8\"",
      "Face Size": "4\", 5\", 6\", 8\", 10\"",
      "Throw Distance": "3-10 feet",
      "Pressure Drop": "0.01-0.10 in. w.g.",
      "Material": "High-grade Aluminium/CRC Steel"
    },
    applications: [
      "Individual Workstations",
      "Small Offices & Cubicles",
      "Residential Rooms",
      "Targeted Cooling Areas",
      "Personal Comfort Zones"
    ],
    finishOptions: [
      { name: "Mill Finish", description: "Natural aluminium finish, cost-effective" },
      { name: "Powder Coat White", description: "Durable white coating, corrosion resistant" },
      { name: "Powder Coat Black", description: "Sleek black finish for modern interiors" },
      { name: "Custom RAL Colors", description: "Any RAL color to match your design" }
    ],
    sizeRanges: {
      standard: ["4\"", "5\"", "6\"", "8\"", "10\""],
      custom: "Custom sizes available from 3\" to 12\" diameter"
    }
  },
  eyeball: {
    title: "Eye-Ball Type Diffusers",
    description: "360° directional control, ideal for clean-rooms and labs.",
    icon: <Compass className="w-6 h-6 text-red-600" />,
    specifications: {
      "Air Flow Range": "50-1500 CFM",
      "Neck Diameter": "4\", 6\", 8\", 10\"",
      "Face Size": "6\", 8\", 10\", 12\"",
      "Throw Distance": "5-20 feet (adjustable)",
      "Pressure Drop": "0.03-0.18 in. w.g.",
      "Material": "High-grade Aluminium/CRC Steel"
    },
    applications: [
      "Clean Rooms & Laboratories",
      "Medical Facilities & Hospitals",
      "Pharmaceutical Manufacturing",
      "Research & Development Centers",
      "Precision Manufacturing Areas"
    ],
    finishOptions: [
      { name: "Mill Finish", description: "Natural aluminium finish, cost-effective" },
      { name: "Powder Coat White", description: "Durable white coating, corrosion resistant" },
      { name: "Powder Coat Black", description: "Sleek black finish for modern interiors" },
      { name: "Custom RAL Colors", description: "Any RAL color to match your design" }
    ],
    sizeRanges: {
      standard: ["6\"", "8\"", "10\"", "12\""],
      custom: "Custom sizes available from 4\" to 16\" diameter"
    }
  },
  swirl: {
    title: "Swirl Diffusers",
    description: "Swirl pattern air distribution with aesthetic appeal.",
    icon: <Sparkles className="w-6 h-6 text-primary" />,
    specifications: {
      "Air Flow Range": "75-2500 CFM",
      "Neck Diameter": "6\", 8\", 10\", 12\", 14\"",
      "Face Size": "8\", 10\", 12\", 14\", 16\", 18\"",
      "Throw Distance": "8-18 feet",
      "Pressure Drop": "0.04-0.20 in. w.g.",
      "Material": "High-grade Aluminium/CRC Steel"
    },
    applications: [
      "Modern Office Spaces",
      "Luxury Hotels & Resorts",
      "High-End Retail Stores",
      "Corporate Lobbies",
      "Architectural Feature Spaces"
    ],
    finishOptions: [
      { name: "Mill Finish", description: "Natural aluminium finish, cost-effective" },
      { name: "Powder Coat White", description: "Durable white coating, corrosion resistant" },
      { name: "Powder Coat Black", description: "Sleek black finish for modern interiors" },
      { name: "Custom RAL Colors", description: "Any RAL color to match your design" }
    ],
    sizeRanges: {
      standard: ["8\"", "10\"", "12\"", "14\"", "16\"", "18\""],
      custom: "Custom sizes available from 6\" to 24\" diameter"
    }
  },
  perforated: {
    title: "Perforated Diffusers",
    description: "Multi-directional airflow through precision perforations.",
    icon: <LayoutPanelLeft className="w-6 h-6 text-red-600" />,
    specifications: {
      "Air Flow Range": "100-3000 CFM",
      "Neck Diameter": "8\", 10\", 12\", 14\", 16\"",
      "Face Size": "12\"x12\", 18\"x18\", 24\"x24\"",
      "Throw Distance": "10-25 feet",
      "Pressure Drop": "0.06-0.30 in. w.g.",
      "Material": "High-grade Aluminium/CRC Steel"
    },
    applications: [
      "Industrial Manufacturing",
      "Food Processing Facilities",
      "Automotive Plants",
      "Electronics Manufacturing",
      "Heavy Machinery Areas"
    ],
    finishOptions: [
      { name: "Mill Finish", description: "Natural aluminium finish, cost-effective" },
      { name: "Powder Coat White", description: "Durable white coating, corrosion resistant" },
      { name: "Powder Coat Black", description: "Sleek black finish for modern interiors" },
      { name: "Custom RAL Colors", description: "Any RAL color to match your design" }
    ],
    sizeRanges: {
      standard: ["12\"x12\"", "18\"x18\"", "24\"x24\"", "36\"x36\""],
      custom: "Custom rectangular sizes available up to 48\"x48\""
    }
  },
  damper: {
    title: "Pressure Relief Dampers",
    description: "Automatic pressure regulation for system protection.",
    icon: <Gauge className="w-6 h-6 text-primary" />,
    specifications: {
      "Air Flow Range": "200-8000 CFM",
      "Duct Size": "6\", 8\", 10\", 12\", 14\", 16\", 18\", 20\"",
      "Operating Pressure": "0.1-2.0 in. w.g.",
      "Leakage Rate": "< 3 CFM/sq.ft @ 1\" w.g.",
      "Temperature Range": "-40°F to 200°F",
      "Material": "Galvanized Steel/Stainless Steel"
    },
    applications: [
      "HVAC System Protection",
      "Pressure Sensitive Areas",
      "Critical Air Balance Systems",
      "Laboratory Exhaust Systems",
      "Industrial Ventilation"
    ],
    finishOptions: [
      { name: "Galvanized Steel", description: "Standard corrosion-resistant finish" },
      { name: "Stainless Steel", description: "Premium corrosion resistance" },
      { name: "Powder Coat", description: "Custom color coating available" },
      { name: "Special Coatings", description: "Chemical-resistant coatings for harsh environments" }
    ],
    sizeRanges: {
      standard: ["6\"", "8\"", "10\"", "12\"", "14\"", "16\"", "18\"", "20\""],
      custom: "Custom sizes available from 4\" to 48\" diameter"
    }
  },
  control: {
    title: "Volume Control Dampers",
    description: "Precise airflow control with manual or motorized operation.",
    icon: <Settings className="w-6 h-6 text-red-600" />,
    specifications: {
      "Air Flow Range": "100-10000 CFM",
      "Duct Size": "4\", 6\", 8\", 10\", 12\", 14\", 16\", 18\", 20\", 24\"",
      "Control Range": "0-100% airflow modulation",
      "Leakage Rate": "< 2 CFM/sq.ft @ 1\" w.g.",
      "Temperature Range": "-40°F to 250°F",
      "Material": "Galvanized Steel/Stainless Steel"
    },
    applications: [
      "Zone Control Systems",
      "VAV (Variable Air Volume) Systems",
      "Energy Management Systems",
      "Building Automation Integration",
      "Precise Climate Control"
    ],
    finishOptions: [
      { name: "Galvanized Steel", description: "Standard corrosion-resistant finish" },
      { name: "Stainless Steel", description: "Premium corrosion resistance" },
      { name: "Powder Coat", description: "Custom color coating available" },
      { name: "Special Coatings", description: "Chemical-resistant coatings for harsh environments" }
    ],
    sizeRanges: {
      standard: ["4\"", "6\"", "8\"", "10\"", "12\"", "14\"", "16\"", "18\"", "20\"", "24\""],
      custom: "Custom sizes available from 3\" to 60\" diameter, rectangular sizes up to 48\"x48\""
    }
  }
};

// 3D Model Component
function Product3DModel({ productType, isHovered, ...props }: { productType: string; isHovered: boolean }) {
  const config = productConfigs[productType as keyof typeof productConfigs];
  
  // Always call useGLTF hook unconditionally
  const modelPath = config?.modelPath || '/3d/CeilingDiffuser.glb';
  const gltf = useGLTF(modelPath);
  
  // If no config or failed to load model, return fallback mesh
  if (!config || !gltf?.scene) {
    return (
      <mesh 
        scale={isHovered ? 1.1 : 1}
        rotation={isHovered ? [0.2, 0.2, 0] : [0, 0, 0]}
        {...props}
      >
        <boxGeometry args={[2, 0.5, 2]} />
        <meshStandardMaterial color={productType === 'jet' ? '#2563eb' : productType === 'spot' ? '#16a34a' : '#7c3aed'} />
      </mesh>
    );
  }

  // Clone and process the loaded scene
  const clonedScene = gltf.scene.clone();
  
  const box = new THREE.Box3().setFromObject(clonedScene);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  
  const maxDimension = Math.max(size.x, size.y, size.z);
  const targetSize = isHovered ? config.scale.hover : config.scale.base;
  const scale = targetSize / maxDimension;
  
  clonedScene.position.sub(center);
  
  return (
    <primitive 
      object={clonedScene} 
      scale={[scale, scale, scale]}
      rotation={isHovered ? config.rotation.hover : config.rotation.base}
      position={config.position}
    />
  );
}

// 3D Viewer Component
function Product3DViewer({ productType, isHovered }: { productType: string; isHovered: boolean }) {
  const config = productConfigs[productType as keyof typeof productConfigs];
  const autoRotateSpeed = config ? (isHovered ? config.autoRotateSpeed.hover : config.autoRotateSpeed.base) : (isHovered ? 4 : 1);
  
  return (
    <div className="w-full h-64 rounded-lg overflow-hidden">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <Suspense fallback={null}>
          <Product3DModel 
            productType={productType}
            isHovered={isHovered}
          />
          <Environment preset="studio" />
        </Suspense>
        <OrbitControls 
          enablePan={false} 
          enableZoom={false}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={autoRotateSpeed}
        />
      </Canvas>
    </div>
  );
}

// Product Detail Card Component
function ProductDetailCard({ productType }: { productType: string }) {
  const [hoveredProduct, setHoveredProduct] = useState(false);
  const [activeTab, setActiveTab] = useState<'specs' | 'applications' | 'finishes' | 'sizes'>('specs');
  
  const product = productDetails[productType as keyof typeof productDetails];
  
  if (!product) return null;

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-300">
      {/* Header with 3D Model */}
      <div className="bg-gradient-to-br from-secondary/10 to-secondary/20 p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              {product.icon}
              <h2 className="text-3xl font-bold text-gray-900">{product.title}</h2>
            </div>
            <p className="text-lg text-gray-600 mb-6">{product.description}</p>
            <Link href="/quote">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center gap-2">
                <Quote className="w-5 h-5" />
                Get a Quote
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
          <div 
            onMouseEnter={() => setHoveredProduct(true)}
            onMouseLeave={() => setHoveredProduct(false)}
          >
            <Product3DViewer 
              productType={productType} 
              isHovered={hoveredProduct}
            />
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex">
          {[
            { key: 'specs', label: 'Specifications', icon: <Ruler className="w-4 h-4" /> },
            { key: 'applications', label: 'Applications', icon: <Building className="w-4 h-4" /> },
            { key: 'finishes', label: 'Finishes', icon: <Palette className="w-4 h-4" /> },
            { key: 'sizes', label: 'Sizes', icon: <Settings className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as 'specs' | 'applications' | 'finishes' | 'sizes')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors duration-200 ${
                activeTab === tab.key
                  ? 'text-red-600 border-b-2 border-red-600 bg-red-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-8">
        {activeTab === 'specs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{key}</h4>
                <p className="text-gray-600">{value}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.applications.map((application, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-secondary/10 rounded-lg">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-gray-800">{application}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'finishes' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.finishOptions.map((finish, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                <h4 className="font-semibold text-gray-900 mb-2">{finish.name}</h4>
                <p className="text-gray-600">{finish.description}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'sizes' && (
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
        )}
      </div>
    </div>
  );
}

export default function ProductDetailsSection() {
  const products = [
    "circular", "jet", "spot", "eyeball", "swirl", "perforated", "damper", "control"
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