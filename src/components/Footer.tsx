'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Image
                src="/images/logo-mark.svg"
                alt="GEE STAR Logo"
                width={32}
                height={32}
                className="w-8 h-8 filter brightness-0 invert"
              />
              <span className="text-2xl font-bold">GEE STAR</span>
            </div>
            <p className="text-primary-foreground/80 mb-6 leading-relaxed">
              Delivering Precision in Air Distribution Products Since 2000. 
              Trusted by HVAC contractors, clean-room integrators & infrastructure developers.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:geestar2000@gmail.com" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Industries Served
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Get a Quote
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Products</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/products/circular-diffusers" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Circular Diffusers
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Jet Diffusers
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Air Showers
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Dampers
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Exhaust Valves
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-primary-foreground/70 mr-3 mt-0.5 flex-shrink-0" />
                <div className="text-primary-foreground/80">
                  <p>B-121 & B-122, Sector 6</p>
                  <p>Noida - 201301</p>
                  <p>Uttar Pradesh, India</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-primary-foreground/70 mr-3 flex-shrink-0" />
                <div className="text-primary-foreground/80">
                  <p>+91 98187 45945</p>
                  <p>+91 95827 52626</p>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-primary-foreground/70 mr-3 flex-shrink-0" />
                <a href="mailto:geestar2000@gmail.com" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  geestar2000@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-primary-foreground/80 mb-4 md:mb-0">
              <p>&copy; 2025 GEE STAR. All rights reserved</p>
            </div>
            
            {/* Certifications & Badges */}
            <div className="flex items-center space-x-6">
              {/* MSME Badge */}
              <div className="flex items-center bg-white bg-opacity-10 rounded-lg px-3 py-2">
                <div className="text-xs font-semibold">
                  <div className="text-primary-foreground">MSME</div>
                  <div className="text-primary-foreground/70">CERTIFIED</div>
                </div>
              </div>
              
              {/* Make in India Badge */}
              <div className="flex items-center bg-white bg-opacity-10 rounded-lg px-3 py-2">
                <div className="text-xs font-semibold">
                  <div className="text-white">MAKE IN</div>
                  <div className="text-red-200">INDIA</div>
                </div>
              </div>
              
              {/* Udyam Registration */}
              <div className="flex items-center bg-white bg-opacity-10 rounded-lg px-3 py-2">
                <div className="text-xs font-semibold">
                  <div className="text-white">UDYAM</div>
                  <div className="text-red-200">REGISTERED</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;