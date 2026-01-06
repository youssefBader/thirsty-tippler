import Link from 'next/link';
import Image from 'next/image';

export default function Services() {
  const services = [
    {
      title: 'Wedding Packages',
      description: 'Comprehensive mobile bar service for your special day',
      features: [
        'Custom cocktail menu design',
        'Premium bar setup and equipment',
        'Professional bartending staff',
        'Signature drink creation',
        'Full event coordination',
      ],
      image: '/gallery/wedding_bar.jpg',
    },
    {
      title: 'Corporate Events',
      description: 'Professional mobile bar service for business gatherings',
      features: [
        'Branded cocktail options',
        'Flexible service packages',
        'Professional presentation',
        'Customizable drink menus',
        'Event planning support',
      ],
      image: '/gallery/corporate_event.jpg',
    },
    {
      title: 'Private Parties',
      description: 'Intimate mobile bar experiences for personal celebrations',
      features: [
        'Personalized service',
        'Custom drink selections',
        'Intimate event packages',
        'Flexible scheduling',
        'Tailored experiences',
      ],
      image: '/gallery/private_party.jpg',
    },
    {
      title: 'Special Occasions',
      description: 'Celebrate milestones with our mobile bar service',
      features: [
        'Birthday celebrations',
        'Anniversary parties',
        'Graduation events',
        'Holiday gatherings',
        'Custom event packages',
      ],
      image: '/gallery/celebration_party.jpg',
    },
  ];

  const addOns = [
    {
      title: 'Signature Cocktail Creation',
      description: 'Custom cocktails designed specifically for your event',
    },
    {
      title: 'Bar Equipment Rental',
      description: 'Premium bar setup and equipment available',
    },
    {
      title: 'Extended Service Hours',
      description: 'Flexible timing to match your event schedule',
    },
    {
      title: 'Multiple Bar Stations',
      description: 'Additional stations for larger events',
    },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6 text-primary-600">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive mobile bar solutions tailored to your event needs
          </p>
        </div>

        {/* Main Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative h-80 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/95 via-primary-800/80 to-primary-700/60" />
              
              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-6 text-white">
                <h2 className="text-3xl font-bold mb-3">
                  {service.title}
                </h2>
                <p className="text-white/90 mb-4 text-sm">
                  {service.description}
                </p>
                <ul className="space-y-2 text-sm">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-white/90">
                      <span className="text-secondary-400 mr-2 font-bold">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Add-Ons Section */}
        <div className="bg-primary-50 p-8 rounded-lg mb-12">
          <h2 className="text-3xl font-semibold mb-6 text-center text-primary-600">
            Additional Services & Add-Ons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addOns.map((addOn, index) => (
              <div key={index} className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  {addOn.title}
                </h3>
                <p className="text-gray-600">{addOn.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Note */}
        <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold mb-4 text-primary-600">
            Customized Pricing
          </h2>
          <p className="text-gray-700 mb-6">
            Every event is unique, and so are our packages. We work with you 
            to create a service package that fits your needs and budget. 
            Contact us for a personalized quote.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-700 transition-colors"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </div>
  );
}

