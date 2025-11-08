import RoomCard from './RoomCard';
import { rooms } from '@/data/sampleData';
import Link from 'next/link';

export default function FeaturedRooms() {
  const featuredRooms = rooms.slice(0, 3);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Featured Rooms & Suites</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our handpicked selection of luxurious accommodations, each designed to provide you with an unforgettable stay.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredRooms.map(room => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/rooms" className="btn btn-primary btn-lg text-white">
            View All Rooms
          </Link>
        </div>
      </div>
    </section>
  );
}