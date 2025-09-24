"use client";

import React, { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, useGLTF } from "@react-three/drei";
import * as THREE from 'three';
import { Fan, Wind, Target, Compass, Sparkles, LayoutPanelLeft, Gauge, Settings } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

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
    modelPath: '/3d/CeilingDiffuser.glb', // Will be replaced with jet-specific model
    scale: { base: 2.8, hover: 3.1 },
    rotation: { 
      base: [0.2, 0, 0], 
      hover: [0.3, 0.2, 0] 
    },
    position: [0, -0.3, 0],
    autoRotateSpeed: { base: 1.5, hover: 5 }
  },
  spot: {
    modelPath: '/3d/CeilingDiffuser.glb', // Will be replaced with spot-specific model
    scale: { base: 3.0, hover: 3.3 },
    rotation: { 
      base: [-0.1, 0, 0], 
      hover: [0.1, -0.1, 0.1] 
    },
    position: [0, -0.4, 0],
    autoRotateSpeed: { base: 0.8, hover: 3 }
  },
  linear: {
    modelPath: '/3d/CeilingDiffuser.glb', // Will be replaced with linear-specific model
    scale: { base: 2.5, hover: 2.8 },
    rotation: { 
      base: [0, 0.3, 0], 
      hover: [0.2, 0.5, 0] 
    },
    position: [0, -0.2, 0],
    autoRotateSpeed: { base: 2, hover: 6 }
  }
};

// 3D Model Component with product-specific configurations
function Product3DModel({ productType, isHovered, ...props }: { productType: string; isHovered: boolean }) {
  // Get configuration for the current product type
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

  // Clone the scene to avoid modifying the original
  const clonedScene = gltf.scene.clone();
  
  // Calculate bounding box to fit model perfectly in container
  const box = new THREE.Box3().setFromObject(clonedScene);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  
  // Calculate scale based on product configuration
  const maxDimension = Math.max(size.x, size.y, size.z);
  const targetSize = isHovered ? config.scale.hover : config.scale.base;
  const scale = targetSize / maxDimension;
  
  // Center the model
  clonedScene.position.sub(center);
  
  // Remove any unwanted meshes or materials from the GLB model
  clonedScene.traverse((child: THREE.Object3D) => {
    if ((child as THREE.Mesh).isMesh) {
      // Log what we're finding in the model
      console.log(`Found mesh in ${productType} GLB:`, child.name, (child as THREE.Mesh).material);
    }
  });
  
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
  // Get auto-rotate speed from product configuration
  const config = productConfigs[productType as keyof typeof productConfigs];
  const autoRotateSpeed = config ? (isHovered ? config.autoRotateSpeed.hover : config.autoRotateSpeed.base) : (isHovered ? 4 : 1);
  
  return (
    <div className="w-full h-56 rounded-lg overflow-hidden ">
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

export default function ProductSection() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const products = [
    {
      title: "Circular Diffusers",
      description: "Uniform 360° air throw, ceiling-hugging swirl design with removable core.",
      icon: <Fan className="w-6 h-6 text-red-600" />,
      type: "circular"
    },
    {
      title: "Jet Diffusers",
      description: "Long-throw, high-velocity airflow ideal for large spaces.",
      icon: <Wind className="w-6 h-6 text-red-600" />,
      type: "jet"
    },
    {
      title: "Spot Diffusers",
      description: "Precise local cooling—compact & adjustable.",
      icon: <Target className="w-6 h-6 text-red-600" />,
      type: "spot"
    },
    {
      title: "Eye-Ball Type Diffusers",
      description: "360° directional control, ideal for clean-rooms and labs.",
      icon: <Compass className="w-6 h-6 text-red-600" />,
      type: "eyeball"
    },
    {
      title: "Swirl Diffusers",
      description: "Swirl pattern air distribution with aesthetic appeal.",
      icon: <Sparkles className="w-6 h-6 text-red-600" />,
      type: "swirl"
    },
    {
      title: "Perforated Diffusers",
      description: "Multi-directional airflow through precision perforations.",
      icon: <LayoutPanelLeft className="w-6 h-6 text-red-600" />,
      type: "perforated"
    },
    {
      title: "Pressure Relief Dampers",
      description: "Automatic pressure regulation for system protection.",
      icon: <Gauge className="w-6 h-6 text-red-600" />,
      type: "damper"
    },
    {
      title: "Volume Control Dampers",
      description: "Precise airflow control with manual or motorized operation.",
      icon: <Settings className="w-6 h-6 text-red-600" />,
      type: "control"
    },
  ];

  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-16 flex lg:flex-row flex-col justify-between items-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
              Our Product Range
            </h2>
            <p className="text-sm text-gray-800 max-w-sm text-end">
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
              <div 
                className="bg-transparent rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-500 ease-out border  h-full cursor-pointer transform hover:scale-105 relative overflow-hidden group"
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

                {/* 3D Viewer */}
                <div className="relative mb-4 z-10  transition-transform duration-400 ease-out group-hover:translate-y-[-2px]">
                  <Product3DViewer 
                    productType={product.type} 
                    isHovered={hoveredProduct === index}
                  />
                </div>

                <div className="py-2 transition-all duration-300 ease-out group-hover:scale-110">
                  {product.icon}
                </div>

                <p className="text-gray-600 leading-relaxed text-sm transition-colors duration-300 ease-out group-hover:text-gray-800">
                  {product.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}