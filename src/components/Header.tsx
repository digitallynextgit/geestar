'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown, Mail, Phone } from 'lucide-react';
import { productDetails } from '@/components/home/ProductDetailsSection';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 lg:mt-[-8vw] mt-0 transition-colors duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent lg:pt-10 pt-0 text-black'
        }`}
    >
        <div className=' px-10 py-1 flex justify-end gap-6 items-center bg-red-500 mb-4'>
          <Link 
            href="mailto:geestar2000@gmail.com"
            className="flex items-center gap-2 text-sm text-white  transition-colors"
            title="Email Geestar"
            aria-label="Email Geestar"
          >
            <Mail className="w-4 h-4" />
            geestar2000@gmail.com
          </Link>
          <Link
            href="tel:+919818745945"
            className="flex items-center gap-2 text-sm text-white  transition-colors"
            title="Call +91 98187 45945"
            aria-label="Call +91 98187 45945"
          >
            <Phone className="w-4 h-4" />
            +91 98187 45945
          </Link>
        </div>
      <div className="max-w-7xl   mx-auto px-4 sm:px-6 lg:px-8">




        <div className="flex justify-between items-center h-10 pt-1">

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/logo.webp"
              alt="Geestar Logo"
              width={200}
              height={200}
              className="l p-2"
            />

            {/* <span
              className={`text-2xl font-bold transition-colors ${
                isScrolled ? 'text-gray-900' : 'text-gray-900'
              }`}
            >
              Geestar
            </span> */}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-primary' : 'text-gray-900 hover:text-primary'
                }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-primary' : 'text-gray-900 hover:text-primary'
                }`}
            >
              About
            </Link>
            {/* Products Dropdown */}
            <div className="relative group">
              <button
                className={`flex items-center font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-primary' : 'text-gray-900 hover:text-primary'
                  }`}
                onClick={() => setIsProductsOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={isProductsOpen}
              >
                Products
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              <div
                className={`absolute left-0 -mt-1 w-[28rem] bg-white border border-gray-200 rounded-lg shadow-xl transition-all duration-200 ${isProductsOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                  } group-hover:opacity-100 group-hover:pointer-events-auto`}
                onMouseLeave={() => setIsProductsOpen(false)}
              >
                <div className="grid grid-cols-2 gap-2 p-4 ">
                  {[
                    'circular',
                    'spot',
                    'airshower',
                    'jet',
                    'eyeball',
                    'pan',
                    'plate',
                    'exhaust',
                    'damper',
                    'butterfly',
                    'spigot',
                  ].map((slug) => (
                    <Link
                      key={slug}
                      href={`/products/${slug}`}
                      className="block px-3 py-2 rounded-md hover:bg-gray-50 text-gray-800 text-sm"
                    >
                      {productDetails[slug as keyof typeof productDetails]?.title ?? slug}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link
              href="/industries"
              className={`font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-primary' : 'text-gray-900 hover:text-primary'
                }`}
            >
              Industries
            </Link>
            <Link
              href="/manufacturing"
              className={`font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-primary' : 'text-gray-900 hover:text-primary'
                }`}
            >
              Manufacturing
            </Link>
            <Link
              href="/contact"
              className={`font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-primary' : 'text-gray-900 hover:text-primary'
                }`}
            >
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/quote">
              <button className="bg-red-500 text-primary-foreground px-6 py-2 rounded-3xl font-medium hover:bg-primary/90 transition-colors">
                Get Quote
              </button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className={`focus:outline-none ${isScrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-primary/30'
                }`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
              <Link href="/" className="block px-3 py-2 text-gray-700 hover:text-primary font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link href="/about" className="block px-3 py-2 text-gray-700 hover:text-primary font-medium" onClick={() => setIsMenuOpen(false)}>About</Link>
              {/* Mobile Products expandable */}
              <button
                className="w-full text-left px-3 py-2 text-gray-700 hover:text-primary font-medium flex items-center justify-between"
                onClick={() => setIsProductsOpen((prev) => !prev)}
                aria-expanded={isProductsOpen}
              >
                <span>Products</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isProductsOpen ? 'rotate-180' : ''}`} />
              </button>
              {isProductsOpen && (
                <div className="pl-4">
                  {[
                    'circular',
                    'spot',
                    'airshower',
                    'jet',
                    'eyeball',
                    'pan',
                    'plate',
                    'exhaust',
                    'damper',
                    'butterfly',
                    'spigot',
                  ].map((slug) => (
                    <Link
                      key={slug}
                      href={`/products/${slug}`}
                      className="block px-3 py-2 text-gray-700 hover:text-primary"
                      onClick={() => { setIsMenuOpen(false); setIsProductsOpen(false); }}
                    >
                      {productDetails[slug as keyof typeof productDetails]?.title ?? slug}
                    </Link>
                  ))}
                </div>
              )}
              <Link href="/industries" className="block px-3 py-2 text-gray-700 hover:text-primary font-medium" onClick={() => setIsMenuOpen(false)}>Industries</Link>
              <Link href="/manufacturing" className="block px-3 py-2 text-gray-700 hover:text-primary font-medium" onClick={() => setIsMenuOpen(false)}>Manufacturing</Link>
              <Link href="/contact" className="block px-3 py-2 text-gray-700 hover:text-primary font-medium" onClick={() => setIsMenuOpen(false)}>Contact</Link>
              <div className="px-3 py-2">
                <Link href="/quote">
                  <button className="w-full bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    Get Quote
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
