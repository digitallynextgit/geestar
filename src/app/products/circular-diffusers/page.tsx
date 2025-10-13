'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Wind, CheckCircle, Phone, Mail } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';

export default function CircularDiffusers() {
  const specifications = [
    { label: 'Material', value: 'High-grade Aluminium / CRC Steel' },
    { label: 'Finish', value: 'Mill Finish / Powder Coat' },
    { label: 'Core Type', value: 'Removable Core Design' },
    { label: 'Air Pattern', value: '360° Horizontal Throw' },
    { label: 'Mounting', value: 'Ceiling Mount' },
    { label: 'Temperature Range', value: '-20°C to +80°C' }
  ];

  const availableSizes = [
    { size: '100mm', cfm: '50-150', application: 'Small rooms, cabins' },
    { size: '150mm', cfm: '100-300', application: 'Medium offices, shops' },
    { size: '200mm', cfm: '200-500', application: 'Large offices, halls' },
    { size: '250mm', cfm: '300-700', application: 'Conference rooms, restaurants' },
    { size: '300mm', cfm: '500-1000', application: 'Large halls, auditoriums' },
    { size: '350mm', cfm: '700-1200', application: 'Industrial spaces' }
  ];

  const features = [
    'Uniform 360° air distribution pattern',
    'Removable core for easy cleaning and maintenance',
    'Ceiling-hugging swirl design minimizes drafts',
    'Available in multiple sizes and finishes',
    'Corrosion-resistant coating options',
    'Easy installation with standard ceiling grid',
    'Low noise operation',
    'Custom sizes available on request'
  ];

  const applications = [
    { sector: 'Commercial Spaces', uses: ['Offices', 'Retail stores', 'Shopping malls', 'Banks'] },
    { sector: 'Hospitality', uses: ['Hotels', 'Restaurants', 'Cafes', 'Lounges'] },
    { sector: 'Healthcare', uses: ['Hospitals', 'Clinics', 'Waiting areas', 'Patient rooms'] },
    { sector: 'Educational', uses: ['Schools', 'Colleges', 'Libraries', 'Classrooms'] }
  ];

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="bg-gray-50 py-4 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/products" className="hover:text-primary">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Circular Diffusers</span>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary/10 to-secondary/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="flex items-center mb-6">
              <Link href="/products">
                <button className="flex items-center text-primary hover:text-primary/90 font-medium">
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back to Products
                </button>
              </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                  <Wind className="w-8 h-8 text-primary" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                    Circular <span className="text-primary">Diffusers</span>
                  </h1>
                </div>
                <p className="text-xl text-gray-600 leading-relaxed mb-6">
                  Uniform 360° air throw with ceiling-hugging swirl design featuring removable core 
                  for optimal air distribution and easy maintenance.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/quote">
                    <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center">
                      <Phone className="mr-2 w-5 h-5" />
                      Get Quote
                    </button>
                  </Link>
                  <Link href="/contact">
                    <button className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors flex items-center justify-center">
                      <Mail className="mr-2 w-5 h-5" />
                      Contact Us
                    </button>
                  </Link>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Specifications</h3>
                <div className="space-y-3">
                  {specifications.slice(0, 4).map((spec, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-gray-600">{spec.label}:</span>
                      <span className="font-medium text-gray-900">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Specifications Table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Technical Specifications</h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-blue-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Size (mm)</th>
                      <th className="px-6 py-4 text-left font-semibold">Air Flow (CFM)</th>
                      <th className="px-6 py-4 text-left font-semibold">Typical Application</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {availableSizes.map((size, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">{size.size}</td>
                        <td className="px-6 py-4 text-gray-700">{size.cfm}</td>
                        <td className="px-6 py-4 text-gray-700">{size.application}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Applications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {applications.map((app, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{app.sector}</h3>
                  <ul className="space-y-2">
                    {app.uses.map((use, idx) => (
                      <li key={idx} className="text-gray-600 flex items-center">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        {use}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Material & Coating Info */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Material & Coating Options</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Material Options</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• High-grade Aluminium (Standard)</li>
                    <li>• CRC Steel (Heavy-duty applications)</li>
                    <li>• Stainless Steel (Corrosive environments)</li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Finish Options</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Mill Finish (Natural aluminium)</li>
                    <li>• Powder Coat (Various colors)</li>
                    <li>• Anodized Finish (Premium option)</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="scaleIn">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Order Circular Diffusers?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Get custom quotes for your specific requirements. We offer competitive pricing 
              and fast delivery across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quote">
                <button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Get Custom Quote
                </button>
              </Link>
              <a href="tel:+919818745945">
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors">
                  Call +91 98187 45945
                </button>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}