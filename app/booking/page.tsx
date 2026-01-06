'use client';

import { useState, useEffect, useRef } from 'react';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    eventTime: '',
    guestCount: '',
    location: '',
    specialRequests: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const locationInputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<any>(null); // Google Maps Autocomplete type

  // Get today's date in YYYY-MM-DD format for min date
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Initialize Address Autocomplete using OpenStreetMap (Free)
  useEffect(() => {
    if (typeof window === 'undefined' || !locationInputRef.current) return;

    const input = locationInputRef.current;
    let timeoutId: NodeJS.Timeout;
    let abortController: AbortController | null = null;

    const handleInput = (e: Event) => {
      const target = e.target as HTMLInputElement;
      const query = target.value.trim();

      // Clear previous timeout
      clearTimeout(timeoutId);

      // If query is too short, don't search
      if (query.length < 3) {
        return;
      }

      // Debounce the search
      timeoutId = setTimeout(async () => {
        // Cancel previous request if any
        if (abortController) {
          abortController.abort();
        }
        abortController = new AbortController();

        try {
          // Use OpenStreetMap Nominatim API (free, no API key needed)
          const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=au&limit=5&addressdetails=1`,
            {
              signal: abortController.signal,
              headers: {
                'User-Agent': 'ThirstyTippler/1.0', // Required by Nominatim
              },
            }
          );

          if (!response.ok) throw new Error('Search failed');

          const data = await response.json();

          // Create a simple datalist for autocomplete
          const datalistId = 'location-suggestions';
          let datalist = document.getElementById(datalistId) as HTMLDataListElement;

          if (!datalist) {
            datalist = document.createElement('datalist');
            datalist.id = datalistId;
            input.setAttribute('list', datalistId);
            document.body.appendChild(datalist);
          }

          // Clear previous options
          datalist.innerHTML = '';

          // Add new options
          data.forEach((place: any) => {
            const option = document.createElement('option');
            const address = place.display_name || place.name;
            option.value = address;
            datalist.appendChild(option);
          });
        } catch (error: any) {
          if (error.name !== 'AbortError') {
            console.error('Address search error:', error);
          }
        }
      }, 300); // 300ms debounce
    };

    // Handle selection from datalist
    const handleSelect = () => {
      const datalist = document.getElementById('location-suggestions');
      if (datalist && input.value) {
        // Value is already set by browser when option is selected
        setFormData((prev) => ({
          ...prev,
          location: input.value,
        }));
      }
    };

    input.addEventListener('input', handleInput);
    input.addEventListener('change', handleSelect);

    return () => {
      clearTimeout(timeoutId);
      if (abortController) {
        abortController.abort();
      }
      input.removeEventListener('input', handleInput);
      input.removeEventListener('change', handleSelect);
      const datalist = document.getElementById('location-suggestions');
      if (datalist) {
        datalist.remove();
      }
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    // For location field, allow manual typing but keep autocomplete working
    if (e.target.name === 'location') {
      setFormData({
        ...formData,
        location: e.target.value,
      });
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit booking request');
      }

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        eventTime: '',
        guestCount: '',
        location: '',
        specialRequests: '',
      });
    } catch (error) {
      console.error('Error submitting booking:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6 text-primary-600">
            Book Your Event
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Let's make your event unforgettable. Fill out the form below and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="eventType" className="block text-sm font-medium text-gray-700 mb-2">
                    Event Type *
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    required
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  >
                    <option value="">Select event type</option>
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="private">Private Party</option>
                    <option value="birthday">Birthday</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="eventDate" className="block text-sm font-medium text-gray-700 mb-2">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    id="eventDate"
                    name="eventDate"
                    required
                    min={getTodayDate()}
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="eventTime" className="block text-sm font-medium text-gray-700 mb-2">
                    Event Time
                  </label>
                  <input
                    type="time"
                    id="eventTime"
                    name="eventTime"
                    value={formData.eventTime}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="guestCount" className="block text-sm font-medium text-gray-700 mb-2">
                    Expected Guest Count *
                  </label>
                  <input
                    type="number"
                    id="guestCount"
                    name="guestCount"
                    required
                    min="1"
                    value={formData.guestCount}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                    Event Location
                  </label>
                  <input
                    ref={locationInputRef}
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Start typing an address (e.g., 119 Harris St)"
                    autoComplete="off"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Type an address and select from Australian address suggestions
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="specialRequests" className="block text-sm font-medium text-gray-700 mb-2">
                  Special Requests or Additional Information
                </label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  rows={5}
                  value={formData.specialRequests}
                  onChange={handleChange}
                  placeholder="Tell us about any special requirements, preferred cocktails, theme, etc."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                />
              </div>

              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                  <p className="font-semibold mb-1">Booking Request Submitted!</p>
                  <p className="text-sm">
                    Thank you for your interest. We've received your booking request and will 
                    contact you within 24 hours to confirm availability and discuss details.
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                  Something went wrong. Please try again or contact us directly.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
              </button>

              <p className="text-sm text-gray-500 text-center">
                * Required fields. We'll contact you within 24 hours to confirm your booking.
              </p>
            </form>
          </div>

          {/* Additional Info */}
          <div className="mt-8 bg-primary-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4 text-primary-600">
              What Happens Next?
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Submit your booking request using the form above</li>
              <li>We'll review your request and check availability</li>
              <li>Within 24 hours, we'll contact you to discuss details</li>
              <li>We'll provide a customized quote based on your needs</li>
              <li>Once confirmed, we'll send a contract and payment details</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

