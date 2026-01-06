export default function About() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6 text-primary-600">
            About Thirsty Tippler
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're passionate about creating exceptional mobile bar experiences 
            that elevate your special events and celebrations.
          </p>
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto space-y-8">
          <section className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-3xl font-semibold mb-4 text-primary-600">
              Our Story
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Thirsty Tippler was born from a passion for craft cocktails and 
              a desire to bring elevated bar experiences directly to your events. 
              We believe that every celebration deserves exceptional service and 
              memorable moments.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Whether it's your dream wedding, a corporate gathering, or an intimate 
              celebration, we're here to make it extraordinary. Our team of 
              professional bartenders and mixologists are dedicated to creating 
              not just drinks, but experiences that your guests will remember.
            </p>
          </section>

          {/* Mission Section */}
          <section className="bg-primary-50 p-8 rounded-lg">
            <h2 className="text-3xl font-semibold mb-4 text-primary-600">
              Our Mission
            </h2>
            <p className="text-gray-700 leading-relaxed">
              To provide premium mobile bar services that combine expert mixology, 
              professional service, and attention to detail. We're committed to 
              making every event we serve a memorable celebration.
            </p>
          </section>

          {/* Values Section */}
          <section className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-3xl font-semibold mb-6 text-primary-600">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  Excellence
                </h3>
                <p className="text-gray-600">
                  We strive for perfection in every cocktail, every service, 
                  and every interaction.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  Professionalism
                </h3>
                <p className="text-gray-600">
                  Our team is trained, experienced, and committed to providing 
                  the highest level of service.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  Creativity
                </h3>
                <p className="text-gray-600">
                  We craft unique experiences tailored to your vision and preferences.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  Reliability
                </h3>
                <p className="text-gray-600">
                  You can count on us to deliver exceptional service, on time, 
                  every time.
                </p>
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="bg-primary-50 p-8 rounded-lg">
            <h2 className="text-3xl font-semibold mb-6 text-primary-600">
              Our Team
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our team consists of experienced mixologists and professional 
              bartenders who are passionate about their craft. Each member brings 
              expertise, creativity, and a commitment to excellence.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We're not just serving drinks. We're creating moments, building 
              connections, and making your event unforgettable.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

