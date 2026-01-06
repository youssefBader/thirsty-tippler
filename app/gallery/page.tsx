export default function Gallery() {
  // Placeholder for gallery images
  // You can replace these with actual image paths later
  const galleryItems = [
    {
      id: 1,
      title: 'Wedding Bar Setup',
      description: 'Elegant mobile bar at a beautiful wedding reception',
      category: 'Weddings',
    },
    {
      id: 2,
      title: 'Craft Cocktails',
      description: 'Signature cocktails crafted by our expert mixologists',
      category: 'Cocktails',
    },
    {
      id: 3,
      title: 'Corporate Event',
      description: 'Professional bar service at a corporate gathering',
      category: 'Corporate',
    },
    {
      id: 4,
      title: 'Bar Station',
      description: 'Premium bar setup with professional equipment',
      category: 'Setup',
    },
    {
      id: 5,
      title: 'Private Party',
      description: 'Intimate mobile bar experience at a private celebration',
      category: 'Private Events',
    },
    {
      id: 6,
      title: 'Special Occasion',
      description: 'Celebrating special moments with style',
      category: 'Special Events',
    },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6 text-primary-600">
            Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take a look at our past events and see the quality of service we provide
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="bg-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              {/* Placeholder for image - replace with actual Image component */}
              <div className="aspect-square bg-gradient-to-br from-secondary-500 to-primary-600 flex items-center justify-center">
                <div className="text-center text-white p-4">
                  <div className="text-6xl mb-4">📸</div>
                  <p className="text-sm opacity-75">Image Placeholder</p>
                  <p className="text-xs mt-2 opacity-50">
                    Replace with actual photo
                  </p>
                </div>
              </div>
              <div className="p-4 bg-white">
                <span className="text-xs text-primary-600 font-semibold uppercase">
                  {item.category}
                </span>
                <h3 className="text-xl font-semibold mt-2 mb-1 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

