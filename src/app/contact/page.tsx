'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import Image from 'next/image';



export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectScope: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Contact form submitted:', formData);
    alert('Thank you for your enquiry! We will get back to you within 24 hours.');
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-[#710014]" />,
      title: 'Address',
      details: ['B-121 & B-122, Sector 6', 'Noida – 201301', 'Uttar Pradesh, India']
    },
    {
      icon: <Phone className="w-6 h-6 text-[#710014]" />,
      title: 'Phone',
      details: ['+91 98187 45945', '+91 95827 52626']
    },
    {
      icon: <Mail className="w-6 h-6 text-[#710014]" />,
      title: 'Email',
      details: ['geestar2000@gmail.com']
    },
    {
      icon: <Clock className="w-6 h-6 text-[#710014]" />,
      title: 'Business Hours',
      details: ['Monday - Saturday: 9:00 AM - 6:00 PM', 'Sunday: Closed']
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-white h-[100vh] pt-48 rounded-3xl my-2 mx-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-[#161616] mb-6">
            Contact <span className="text-[#710014]">Us</span>
          </h1>
              <p className="text-xl text-[#161616]/80 max-w-3xl mx-auto leading-relaxed">
                Get in touch with our experts for custom air distribution solutions, 
                technical support, and rapid quote requests.
              </p>
              <Image
              src="/images/banners/contact.webp"
              alt="Contact GEE STAR"
              width={1200}
              height={100}
              className="w-[30vw] h-full ml-[22vw]"
            />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16 bg-[#F2F1ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <AnimatedSection key={index} animation="scaleIn" delay={index * 0.1}>
                <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-[#B38F6F]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    {info.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-[#161616] mb-3">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-[#161616]/70">{detail}</p>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content - Form and Map */}
      <section className="py-16 bg-[#F2F1ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <AnimatedSection animation="fadeInUp">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-[#161616] mb-6">Send us an Enquiry</h2>
                <p className="text-[#161616]/80 mb-6">
                  Fill out the form below for project scope discussions and rapid quote requests.
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-[#161616] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-[#B38F6F] rounded-lg focus:ring-2 focus:ring-[#710014] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#161616] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-[#B38F6F] rounded-lg focus:ring-2 focus:ring-[#710014] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-[#161616] mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-[#B38F6F] rounded-lg focus:ring-2 focus:ring-[#710014] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#161616] mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-[#B38F6F] rounded-lg focus:ring-2 focus:ring-[#710014] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#161616] mb-2">
                      Project Scope
                    </label>
                    <input
                      type="text"
                      name="projectScope"
                      value={formData.projectScope}
                      onChange={handleInputChange}
                      placeholder="e.g., HVAC installation for 50-room hotel"
                      className="w-full px-4 py-3 border border-[#B38F6F] rounded-lg focus:ring-2 focus:ring-[#710014] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#161616] mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      required
                      placeholder="Describe your requirements, timeline, or any specific questions..."
                      className="w-full px-4 py-3 border border-[#B38F6F] rounded-lg focus:ring-2 focus:ring-[#710014] focus:border-transparent"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#710014] text-[#F2F1ED] py-4 px-6 rounded-lg font-semibold hover:bg-[#B38F6F] transition-colors flex items-center justify-center"
                  >
                    <Send className="mr-2 w-5 h-5" />
                    Send Enquiry
                  </button>
                </form>
              </div>
            </AnimatedSection>

            {/* Map and Location Info */}
            <AnimatedSection animation="fadeInUp" delay={0.2}>
              <div className="space-y-8">
                {/* Google Map Embed */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                  <div className="p-6 border-b">
                    <h3 className="text-xl font-semibold text-[#161616]">Our Location</h3>
                    <p className="text-[#161616]/70 mt-1">Visit our manufacturing facility in Noida</p>
                  </div>
                  <div className="h-80">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0123456789!2d77.3123456!3d28.6123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzQ0LjQiTiA3N8KwMTgnNDQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="GEE STAR Location"
                    />
                  </div>
                </div>

                {/* Quick Contact Options */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-semibold text-[#161616] mb-4">Quick Contact</h3>
                  <div className="space-y-4">
                    <a
                      href="tel:+919818745945"
                      className="flex items-center p-4 bg-[#F2F1ED] rounded-lg hover:bg-[#B38F6F]/20 transition-colors"
                    >
                      <Phone className="w-6 h-6 text-[#710014] mr-4" />
                      <div>
                        <p className="font-semibold text-[#161616]">Call Now</p>
                        <p className="text-[#710014]">+91 98187 45945</p>
                      </div>
                    </a>
                    
                    <a
                      href="mailto:geestar2000@gmail.com"
                      className="flex items-center p-4 bg-[#F2F1ED] rounded-lg hover:bg-[#B38F6F]/20 transition-colors"
                    >
                      <Mail className="w-6 h-6 text-[#710014] mr-4" />
                      <div>
                        <p className="font-semibold text-[#161616]">Email Us</p>
                        <p className="text-[#710014]">geestar2000@gmail.com</p>
                      </div>
                    </a>
                    
                    <a
                      href="https://wa.me/919818745945?text=Hi%20GEE%20STAR!%20I%20need%20information%20about%20your%20air%20distribution%20products."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-4 bg-[#F2F1ED] rounded-lg hover:bg-[#B38F6F]/20 transition-colors"
                    >
                      <MessageCircle className="w-6 h-6 text-[#710014] mr-4" />
                      <div>
                        <p className="font-semibold text-[#161616]">WhatsApp</p>
                        <p className="text-[#710014]">Instant Communication</p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="py-16 bg-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center text-[#F2F1ED]">
              <h2 className="text-3xl font-bold mb-4">Why Choose GEE STAR?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                <div>
                  <h3 className="text-xl font-semibold mb-2">20+ Years Experience</h3>
                  <p className="text-[#F2F1ED]/80">Trusted expertise in air distribution solutions</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">MSME Certified</h3>
                  <p className="text-[#F2F1ED]/80">Government registered and quality assured</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Custom Solutions</h3>
                  <p className="text-[#F2F1ED]/80">Tailored products for your specific needs</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}