'use client';

import React from 'react';
import Image from 'next/image';
import AnimatedSection from '@/components/AnimatedSection';
import ProductDetailsSection from '@/components/home/ProductDetailsSection';

export default function Products() {


  return (
    <div className="min-h-screen">
      {/* Hero Section */}
    <section className="bg-gradient-to-br from-secondary/10 to-secondary/20 h-[100vh] pt-48 rounded-3xl my-2 mx-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-semibold text-gray-900 mb-6">
            Our <span className="text-primary">Products</span>
          </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Comprehensive air distribution solutions crafted from high-grade aluminium and CRC sheets 
                with mill or powder-coat finishes for superior corrosion resistance.
              </p>
            </div>
            <Image
              src="/images/about.webp"
              alt="About GEE STAR"
              width={1200}
              height={100}
              className="w-[50vw] h-full ml-[15vw]"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Material Quality Section */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center flex justify-between items-center">
              <h2 className="text-6xl font-semibold text-gray-900 mb-4 text-left ">Premium Materials & Finishes</h2>
              <p className="text-lg text-gray-600 max-w-[30vw] mx-auto text-right">
                All products are crafted from <strong>high-grade aluminium or CRC sheets</strong>, 
                with mill or powder-coat finishes for corrosion resistance and long-lasting performance.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 ">
        <div className="max-w-7xl mx-auto ">
         <ProductDetailsSection />
        </div>
      </section>


    </div>
  );
}