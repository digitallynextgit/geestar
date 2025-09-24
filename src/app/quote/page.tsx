'use client';

import React, { useState } from 'react';
import { Phone, Mail, Upload, MessageCircle, CheckCircle, FileText } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';

export default function GetQuote() {
  const [formData, setFormData] = useState({
    productCategory: '',
    specifications: '',
    quantity: '',
    application: '',
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    message: ''
  });

  const [files, setFiles] = useState<File[]>([]);

  const productCategories = [
    'Circular Diffusers',
    'Jet Diffusers',
    'Spot Diffusers',
    'Eye-Ball Type Diffusers',
    'Air Showers',
    'Pan Diffusers',
    'Plaque Diffusers',
    'Exhaust Valves',
    'Single Flap Dampers',
    'Butterfly Dampers',
    'Duct Adaptors (Spigots)',
    'Custom Solution'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData, files);
    alert('Quote request submitted successfully! We will contact you within 24 hours.');
  };

  const whatsappMessage = encodeURIComponent(
    `Hi GEE STAR! I'm interested in getting a quote for ${formData.productCategory || 'air distribution products'}. Please provide pricing and availability details.`
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Get a <span className="text-red-600">Quote</span>
          </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Make your inquiry count. Get competitive pricing and fast delivery 
                for all your air distribution product needs.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-blue-600 px-8 py-6">
              <h2 className="text-2xl font-bold text-white">Request Your Custom Quote</h2>
              <p className="text-blue-100 mt-2">Fill out the form below and we&apos;ll get back to you within 24 hours</p>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {/* Product Selection */}
              <AnimatedSection animation="fadeInUp" delay={0.1}>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Product Category *
                  </label>
                  <select
                    name="productCategory"
                    value={formData.productCategory}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Product Category</option>
                    {productCategories.map((category) => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </AnimatedSection>

              {/* Specifications and Quantity */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatedSection animation="fadeInUp" delay={0.2}>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Specifications
                    </label>
                    <input
                      type="text"
                      name="specifications"
                      value={formData.specifications}
                      onChange={handleInputChange}
                      placeholder="e.g., 200mm, Powder Coat Finish"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </AnimatedSection>

                <AnimatedSection animation="fadeInUp" delay={0.3}>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Quantity *
                    </label>
                    <input
                      type="text"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      placeholder="e.g., 50 units"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </AnimatedSection>
              </div>

              {/* Application Details */}
              <AnimatedSection animation="fadeInUp" delay={0.4}>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Application Details
                  </label>
                  <textarea
                    name="application"
                    value={formData.application}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Describe your project, installation requirements, or specific use case"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </AnimatedSection>

              {/* File Upload */}
              <AnimatedSection animation="fadeInUp" delay={0.5}>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Upload Project Files (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 mb-2">Upload drawings, specifications, or project files</p>
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      multiple
                      accept=".pdf,.dwg,.jpg,.jpeg,.png,.doc,.docx"
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors inline-block"
                    >
                      Choose Files
                    </label>
                    {files.length > 0 && (
                      <div className="mt-4 text-left">
                        <p className="text-sm font-medium text-gray-900 mb-2">Selected files:</p>
                        {files.map((file, index) => (
                          <div key={index} className="flex items-center text-sm text-gray-600">
                            <FileText className="w-4 h-4 mr-2" />
                            {file.name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </AnimatedSection>

              {/* Company Information */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Company Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <AnimatedSection animation="fadeInUp" delay={0.6}>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </AnimatedSection>

                  <AnimatedSection animation="fadeInUp" delay={0.7}>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Contact Person *
                      </label>
                      <input
                        type="text"
                        name="contactName"
                        value={formData.contactName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </AnimatedSection>

                  <AnimatedSection animation="fadeInUp" delay={0.8}>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </AnimatedSection>

                  <AnimatedSection animation="fadeInUp" delay={0.9}>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </AnimatedSection>
                </div>
              </div>

              {/* Additional Message */}
              <AnimatedSection animation="fadeInUp" delay={1.0}>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Additional Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Any additional requirements, timeline, or questions..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </AnimatedSection>

              {/* Submit Button */}
              <AnimatedSection animation="scaleIn" delay={1.1}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                        type="submit"
                        className="w-full bg-red-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center"
                      >
                    <CheckCircle className="mr-2 w-5 h-5" />
                    Submit Quote Request
                  </button>
                  <a
                    href={`https://wa.me/919818745945?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
                  >
                    <MessageCircle className="mr-2 w-5 h-5" />
                    WhatsApp Quote
                  </a>
                </div>
              </AnimatedSection>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center text-white">
              <h2 className="text-3xl font-bold mb-4">Need Immediate Assistance?</h2>
              <p className="text-xl text-blue-100 mb-8">
                Our experts are ready to help you with custom solutions and technical support
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+919818745945">
                  <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center">
                    <Phone className="mr-2 w-5 h-5" />
                    Call +91 98187 45945
                  </button>
                </a>
                <a href="mailto:geestar2000@gmail.com">
                  <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors flex items-center justify-center">
                    <Mail className="mr-2 w-5 h-5" />
                    Email Us
                  </button>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}