'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact' },
    { href: '/booking', label: 'Book Now' },
  ];

  return (
    <header
      className={`${
        isHomePage
          ? 'absolute top-0 left-0 right-0 z-50 bg-transparent'
          : 'sticky top-0 z-50 bg-white shadow-md'
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            {!logoError && (
              <div className="relative h-16 w-16 md:h-20 md:w-20">
                <Image
                  src="/logo.svg"
                  alt="Thirsty Tippler Logo"
                  fill
                  className="object-contain"
                  onError={() => setLogoError(true)}
                />
              </div>
            )}
            <span
              className={`text-2xl font-bold ${
                isHomePage ? 'text-white' : 'text-primary-600'
              }`}
            >
              Thirsty Tippler
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${
                  isHomePage
                    ? 'text-white hover:text-secondary-400'
                    : 'text-gray-700 hover:text-primary-600'
                } transition-colors ${
                  link.label === 'Book Now'
                    ? 'bg-secondary-500 text-white px-4 py-2 rounded-full hover:bg-secondary-600'
                    : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden ${
              isHomePage ? 'text-white' : 'text-gray-700'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            className={`md:hidden mt-4 pb-4 rounded-lg p-4 ${
              isHomePage ? 'bg-primary-800/95' : 'bg-gray-50'
            }`}
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${
                    isHomePage
                      ? 'text-white hover:text-secondary-400'
                      : 'text-gray-700 hover:text-primary-600'
                  } transition-colors py-2 ${
                    link.label === 'Book Now'
                      ? 'bg-secondary-500 text-white px-4 py-2 rounded-full text-center hover:bg-secondary-600'
                      : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

