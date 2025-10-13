'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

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
      className={`sticky top-0 z-50 lg:mt-[-6vw] mt-0 transition-colors duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent lg:pt-10 pt-0 text-black'
      }`}
    >
      <div className="max-w-7xl   mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Image
              src="/images/logo-mark.svg"
              alt="Geestar Logo"
              width={32}
              height={32}
              className="w-8 h-8 bg-red-500 rounded-full p-2"
            />
            <span
              className={`text-2xl font-bold transition-colors ${
                isScrolled ? 'text-gray-900' : 'text-gray-900'
              }`}
            >
              Geestar
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {['Home', 'About', 'Products', 'Industries', 'Manufacturing', 'Contact'].map(
              (item) => (
                <Link
                  key={item}
                  href={`/${item === 'Home' ? '' : item.toLowerCase().replace(' ', '')}`}
                  className={`font-medium transition-colors ${
                    isScrolled
                      ? 'text-gray-700 hover:text-primary'
                      : 'text-gray-900 hover:text-primary'
                  }`}
                >
                  {item}
                </Link>
              )
            )}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/quote">
              <button className="bg-primary text-primary-foreground px-6 py-2 rounded-3xl font-medium hover:bg-primary/90 transition-colors">
                Get Quote
              </button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className={`focus:outline-none ${
                isScrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-primary/30'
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
              {['Home', 'About Us', 'Products', 'Industries', 'Manufacturing', 'Contact'].map(
                (item) => (
                  <Link
                    key={item}
                    href={`/${item === 'Home' ? '' : item.toLowerCase().replace(' ', '')}`}
                    className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </Link>
                )
              )}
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
