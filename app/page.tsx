'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Bar images
  const slides = [
    {
      id: 1,
      image: '/gallery/bar1.jpg',
      alt: 'Thirsty Tippler Mobile Bar',
    },
    {
      id: 2,
      image: '/gallery/bar2.jpg',
      alt: 'Craft Cocktails',
    },
    {
      id: 3,
      image: '/gallery/bar3.jpg',
      alt: 'Professional Bar Service',
    },
    {
      id: 4,
      image: '/gallery/bar4.JPG',
      alt: 'Event Bar Setup',
    },
  ];

  // Auto-advance slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div>
      {/* Hero Section with Slideshow */}
      <section className="relative h-screen md:h-[90vh] overflow-hidden pt-20">
        {/* Background Slideshow */}
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="relative w-full h-full bg-primary-800">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  className="object-cover object-center"
                  priority={index === 0}
                  sizes="100vw"
                  style={{
                    objectPosition: slide.id === 3 ? 'center center' : 'center center'
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Subtle overlay for better text readability - only on left side */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/40 via-primary-900/20 to-transparent" />

        {/* Content Container */}
        <div className="relative h-full">
          <div className="h-full flex items-center">
            <div className="w-full">
              {/* Promotional Banner (Left Side) - Attached to left, rounded from right side */}
              <div className="z-10 max-w-2xl">
                <div className="bg-secondary-500 rounded-l-none rounded-r-[4rem] pl-6 pr-8 py-4 md:pl-8 md:pr-12 md:py-5 shadow-2xl">
                  <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
                    Elevate Your Event
                  </h1>
                  <p className="text-sm md:text-base text-white mb-3 leading-relaxed">
                    Premium mobile bar experiences for weddings, corporate events, and special occasions.
                  </p>
                  <p className="text-xs md:text-sm text-white/90 mb-4">
                    Subscribe to get the latest deals, special offers, and event inspiration straight to your inbox.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Link
                      href="/booking"
                      className="bg-white text-secondary-600 px-5 py-2 rounded-full font-semibold hover:bg-primary-50 transition-colors text-xs md:text-sm flex items-center justify-center gap-2"
                    >
                      <span>Book Your Event</span>
                    </Link>
                    <Link
                      href="/contact"
                      className="bg-primary-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-primary-700 transition-colors text-xs md:text-sm"
                    >
                      Get in Touch
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? 'w-8 bg-white'
                    : 'w-3 bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary-600">
            Why Choose Thirsty Tippler?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Craft Cocktails Card */}
            <div className="relative h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="absolute inset-0">
                <Image
                  src="/gallery/craft_cocktails.jpg"
                  alt="Craft cocktails"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-800/70 to-primary-700/50" />
              <div className="relative h-full flex flex-col justify-end p-6 text-white text-center">
                <h3 className="text-3xl font-bold mb-3">
                  Craft Cocktails
                </h3>
                <p className="text-white/90 text-sm">
                  Expert mixologists creating signature cocktails tailored to your event
                </p>
              </div>
            </div>

            {/* Professional Service Card */}
            <div className="relative h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="absolute inset-0">
                <Image
                  src="/gallery/professional_services.jpg"
                  alt="Professional service"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-800/70 to-primary-700/50" />
              <div className="relative h-full flex flex-col justify-end p-6 text-white text-center">
                <h3 className="text-3xl font-bold mb-3">
                  Professional Service
                </h3>
                <p className="text-white/90 text-sm">
                  Trained bartenders providing exceptional service with attention to detail
                </p>
              </div>
            </div>

            {/* Memorable Experience Card */}
            <div className="relative h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="absolute inset-0">
                <Image
                  src="/gallery/memorable_experience.jpg"
                  alt="Memorable experience"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-800/70 to-primary-700/50" />
              <div className="relative h-full flex flex-col justify-end p-6 text-white text-center">
                <h3 className="text-3xl font-bold mb-3">
                  Memorable Experience
                </h3>
                <p className="text-white/90 text-sm">
                  Create unforgettable moments that your guests will talk about for years
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary-600">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Wedding Card */}
            <div className="relative h-64 rounded-lg overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl transition-shadow">
              <div className="absolute inset-0">
                <Image
                  src="/gallery/wedding_bar.jpg"
                  alt="Wedding bar service"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-800/70 to-primary-700/50" />
              <div className="relative h-full flex flex-col justify-end p-6 text-white">
                <h3 className="text-3xl font-bold mb-2">Weddings</h3>
                <p className="text-white/90 mb-3 text-sm">
                  Make your special day even more memorable with our elegant mobile bar service.
                </p>
                <ul className="text-sm text-white/80 space-y-1">
                  <li>• Custom cocktail menus</li>
                  <li>• Premium bar setup</li>
                  <li>• Professional bartending staff</li>
                </ul>
              </div>
            </div>

            {/* Corporate Events Card */}
            <div className="relative h-64 rounded-lg overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl transition-shadow">
              <div className="absolute inset-0">
                <Image
                  src="/gallery/corporate_event.jpg"
                  alt="Corporate event bar service"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-800/70 to-primary-700/50" />
              <div className="relative h-full flex flex-col justify-end p-6 text-white">
                <h3 className="text-3xl font-bold mb-2">Corporate Events</h3>
                <p className="text-white/90 mb-3 text-sm">
                  Impress clients and colleagues with our sophisticated mobile bar experience.
                </p>
                <ul className="text-sm text-white/80 space-y-1">
                  <li>• Branded cocktail options</li>
                  <li>• Flexible service packages</li>
                  <li>• Professional presentation</li>
                </ul>
              </div>
            </div>

            {/* Private Parties Card */}
            <div className="relative h-64 rounded-lg overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl transition-shadow">
              <div className="absolute inset-0">
                <Image
                  src="/gallery/private_party.jpg"
                  alt="Private party bar service"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-800/70 to-primary-700/50" />
              <div className="relative h-full flex flex-col justify-end p-6 text-white">
                <h3 className="text-3xl font-bold mb-2">Private Parties</h3>
                <p className="text-white/90 mb-3 text-sm">
                  Celebrate milestones and special occasions in style.
                </p>
                <ul className="text-sm text-white/80 space-y-1">
                  <li>• Personalized service</li>
                  <li>• Custom drink selections</li>
                  <li>• Intimate event packages</li>
                </ul>
              </div>
            </div>

            {/* Special Occasions Card */}
            <div className="relative h-64 rounded-lg overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl transition-shadow">
              <div className="absolute inset-0">
                <Image
                  src="/gallery/celebration_party.jpg"
                  alt="Special occasion bar service"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-800/70 to-primary-700/50" />
              <div className="relative h-full flex flex-col justify-end p-6 text-white">
                <h3 className="text-3xl font-bold mb-2">Special Occasions</h3>
                <p className="text-white/90 mb-3 text-sm">
                  Birthdays, anniversaries, graduations - we make every event special.
                </p>
                <ul className="text-sm text-white/80 space-y-1">
                  <li>• Tailored packages</li>
                  <li>• Flexible scheduling</li>
                  <li>• Memorable experiences</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-block bg-secondary-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-secondary-600 transition-colors"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Elevate Your Event?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Let's create an unforgettable experience together
          </p>
          <Link
            href="/contact"
            className="inline-block bg-secondary-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-secondary-600 transition-colors text-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
