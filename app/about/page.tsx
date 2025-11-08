import Image from 'next/image';
import { hotelInfo, amenities } from '@/data/sampleData';
import { Award, Heart, Users, TrendingUp } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-primary">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920"
            alt="About The Satori Bay"
            fill
            className="object-cover opacity-30"
          />
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-5xl font-bold mb-4">About The Satori Bay</h1>
            <p className="text-xl max-w-2xl">
              A story of luxury, tradition, and unparalleled hospitality on Sri Lanka's Southern Coast
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Our Story */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 2010, The Satori Bay was born from a vision to create a sanctuary where 
                luxury meets the natural beauty of Sri Lanka's coastline. Nestled in the historic 
                town of Tangalle, our resort has grown to become one of the region's most beloved 
                destinations.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                The name "Satori" represents enlightenment and awakening - principles we embody 
                through our commitment to mindful hospitality, sustainable practices, and creating 
                transformative experiences for our guests.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we proudly serve thousands of guests from around the world, each leaving 
                with cherished memories and a deeper connection to the beauty of Sri Lanka.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800"
                alt="Our Story"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl font-bold text-primary mb-2">14+</div>
              <div className="text-gray-600">Years of Excellence</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl font-bold text-primary mb-2">{hotelInfo.totalReviews}+</div>
              <div className="text-gray-600">Happy Guests</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl font-bold text-primary mb-2">{hotelInfo.rating}</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-gray-600">Team Members</div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4">
                <Heart className="text-primary" size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Hospitality</h3>
              <p className="text-gray-600">
                We treat every guest like family, ensuring comfort and care in every interaction.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4">
                <Award className="text-primary" size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Excellence</h3>
              <p className="text-gray-600">
                We strive for perfection in every detail, from service to amenities.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4">
                <Users className="text-primary" size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community</h3>
              <p className="text-gray-600">
                We support local communities and preserve Sri Lankan culture and traditions.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4">
                <TrendingUp className="text-primary" size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
              <p className="text-gray-600">
                We're committed to eco-friendly practices and environmental conservation.
              </p>
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-3xl font-bold mb-6">Our Location</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                The Satori Bay is located in Tangalle, a charming coastal town on Sri Lanka's 
                Southern Coast. Our beachfront property offers direct access to pristine beaches, 
                crystal-clear waters, and breathtaking sunsets.
              </p>
              <div className="space-y-2 text-gray-600">
                <p><strong>Address:</strong> {hotelInfo.location.address}</p>
                <p><strong>City:</strong> {hotelInfo.location.city}</p>
                <p><strong>Region:</strong> {hotelInfo.location.region}</p>
                <p><strong>Country:</strong> {hotelInfo.location.country}</p>
              </div>
              <div className="mt-6">
                <h3 className="font-semibold mb-2">Nearby Attractions:</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Mulkirigala Rock Temple (15 km)</li>
                  <li>Rekawa Turtle Beach (8 km)</li>
                  <li>Hummanaya Blow Hole (25 km)</li>
                  <li>Tangalle Beach (2 km)</li>
                </ul>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63404.47234866878!2d80.76!3d6.02!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3bd0c2e8d8f6d%3A0x3d1e0f0e0e0e0e0e!2sTangalle%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}