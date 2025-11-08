import Link from 'next/link';
import Image from 'next/image';
import { Users, Maximize, Star, Wifi, Coffee, Wind } from 'lucide-react';

interface Room {
  id: number;
  name: string;
  shortDescription: string;
  images: string[];
  price: number;
  originalPrice?: number;
  maxGuests: number;
  size: number;
  rating: number;
  reviews: number;
  // Add any other fields you use
}

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300">
      <figure className="relative h-64 overflow-hidden">
        <Image
          src={room.images[0]}
          alt={room.name}
          fill
          className="object-cover hover:scale-110 transition-transform duration-300"
        />
        {room.originalPrice && room.originalPrice > room.price && (
          <div className="badge badge-secondary absolute top-4 right-4 text-white">
            Save ${room.originalPrice - room.price}
          </div>
        )}
      </figure>

      <div className="card-body">
        <h2 className="card-title text-xl">
          {room.name}
          {room.rating >= 4.8 && (
            <div className="badge badge-accent text-white">Popular</div>
          )}
        </h2>

        <p className="text-gray-600 text-sm">{room.shortDescription}</p>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600 my-2">
          <span className="flex items-center gap-1">
            <Users size={16} />
            {room.maxGuests} Guests
          </span>
          <span className="flex items-center gap-1">
            <Maximize size={16} />
            {room.size}m²
          </span>
          <span className="flex items-center gap-1">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            {room.rating} ({room.reviews})
          </span>
        </div>

        <div className="flex gap-3 text-gray-500 my-2">
          <Wifi size={18} />
          <Wind size={18} />
          <Coffee size={18} />
        </div>

        <div className="card-actions justify-between items-center mt-4">
          <div>
            {room.originalPrice && room.originalPrice > room.price && (
              <span className="text-gray-400 line-through text-sm">
                ${room.originalPrice}
              </span>
            )}
            <div className="text-2xl font-bold text-primary">
              ${room.price}
              <span className="text-sm text-gray-500 font-normal">/night</span>
            </div>
          </div>
          <Link href={`/rooms/${room.id}`} className="btn btn-primary text-white">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
