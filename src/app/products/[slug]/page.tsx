'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import AnimatedSection from '@/components/AnimatedSection';
import { CheckCircle, Ruler, Building, Palette, ArrowLeft, Quote, ArrowRight, Settings } from 'lucide-react';
import { productDetails, productImages } from '@/components/home/ProductDetailsSection';
 
type ProductDetail = {
  title: string;
  tagline?: string;
  description: string;
  icon: React.ReactNode;
  features?: string[];
  specifications: Record<string, string>;
  applications: string[];
  finishOptions: { name: string; description: string }[];
  sizeRanges?: { standard: string[]; custom: string };
};

export default function ProductPage() {
  const params = useParams();
  const slug = (params?.slug as string) || '';
  const product = productDetails[slug as keyof typeof productDetails] as ProductDetail | undefined;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Product not found</h1>
          <Link href="/" className="text-primary underline mt-4 inline-block">Back to Home</Link>
        </div>
      </div>
    );
  }

  const imageSrc = productImages[slug] || '/images/products/cir.jpg';
  const features = product.features ?? [];
  const applications = product.applications ?? [];
  const finishes = product.finishOptions ?? [];
  const sizeRanges = product.sizeRanges ?? { standard: [], custom: '' };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#F2F1ED] py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="flex items-center mb-6">
              <Link href="/" className="flex items-center text-primary hover:text-primary/90 font-medium">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
              </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  {product.icon}
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-900">{product.title}</h1>
                </div>
                {product.tagline && (
                  <p className="text-base md:text-lg text-secondary font-medium mb-2">{product.tagline}</p>
                )}
                <p className="text-lg text-gray-600 mb-6">{product.description}</p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/quote">
                    <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center gap-2">
                      <Quote className="w-5 h-5" />
                      Get a Quote
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </Link>
                  <Link href="/contact" className="inline-block">
                    <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-secondary/20 transition-colors">Contact our HVAC Solutions Team</button>
                  </Link>
                </div>
              </div>
              <div className="w-full h-64 rounded-lg overflow-hidden bg-white">
                <div className="relative w-full h-64">
                  <Image
                    src={imageSrc}
                    alt={slug}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Full Details */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Key Features */}
          {features.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-semibold text-gray-900">Key Features</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-secondary/10 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-gray-800">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* Specifications */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Ruler className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-semibold text-gray-900">Specifications</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">{key}</h4>
                  <p className="text-gray-600">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Applications */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Building className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-semibold text-gray-900">Applications</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {applications.map((application, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-secondary/10 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-gray-800">{application}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Finishes */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Palette className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-semibold text-gray-900">Finishes</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {finishes.map((finish, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                  <h4 className="font-semibold text-gray-900 mb-2">{finish.name}</h4>
                  <p className="text-gray-600">{finish.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sizes */}
          {(sizeRanges.standard.length > 0 || sizeRanges.custom) && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Settings className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-semibold text-gray-900">Sizes</h2>
              </div>
              <div className="space-y-6">
                {sizeRanges.standard.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Standard Sizes</h4>
                    <div className="flex flex-wrap gap-3">
                      {sizeRanges.standard.map((size, index) => (
                        <span key={index} className="bg-secondary/20 text-secondary px-4 py-2 rounded-full font-medium">
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {sizeRanges.custom && (
                  <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-6">
                    <h4 className="font-semibold text-secondary mb-2">Custom Sizes Available</h4>
                    <p className="text-secondary">{sizeRanges.custom}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Why Choose Geestar Diffusers? */}
          <div className="bg-gradient-to-br from-secondary/10 to-secondary/20 border border-secondary/30 rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">Why Choose Geestar Diffusers?</h2>
            <p className="text-gray-700">
              With in-house design precision, quality-controlled manufacturing, and a strong focus on performance,
              Geestar ensures every diffuser delivers reliable, noise-free air circulation with a sleek architectural look.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}