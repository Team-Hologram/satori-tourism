import Hero from '@/components/Hero';
import FeaturedRooms from '@/components/FeaturedRooms';
import Amenities from '@/components/Amenities';
import Reviews from '@/components/Reviews';
import Newsletter from '@/components/Newsletter';
import { experiences, hotelInfo } from '@/data/sampleData';
import Image from 'next/image';
import { MapPin, Award, Heart, Shield } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Hero />

      {/* Welcome Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Welcome to Paradise
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {hotelInfo.description}
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our resort features {experiences.length}+ unique experiences, world-class amenities, 
                and breathtaking views that will make your stay unforgettable. Whether you're here 
                for a romantic getaway, family vacation, or solo retreat, The Satori Bay promises 
                an experience beyond compare.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold">Prime Location</h3>
                    <p className="text-sm text-gray-600">Beachfront property</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold">Award Winning</h3>
                    <p className="text-sm text-gray-600">Top rated resort</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold">Guest Favorite</h3>
                    <p className="text-sm text-gray-600">{hotelInfo.rating}/5.0 rating</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold">Safe & Secure</h3>
                    <p className="text-sm text-gray-600">24/7 security</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-96 md:h-full min-h-[400px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800"
                alt="The Satori Bay Resort"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <FeaturedRooms />

      {/* Experiences */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Unique Experiences</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Create unforgettable memories with our curated selection of activities and experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {experiences.map(experience => (
              <div key={experience.id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition">
                <figure className="relative h-48">
                  <Image
                    src={experience.image}
                    alt={experience.name}
                    fill
                    className="object-cover"
                  />
                </figure>
                <div className="card-body">
                  <h3 className="card-title text-lg">{experience.name}</h3>
                  <p className="text-sm text-gray-600">{experience.description}</p>
                  <div className="card-actions justify-between items-center mt-4">
                    <span className="text-xl font-bold text-primary">
                      ${experience.price}
                    </span>
                    <button className="btn btn-sm btn-primary text-white">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Amenities />
      <Reviews />
      <Newsletter />
    </>
  );
}