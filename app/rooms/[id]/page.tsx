"use client";

import { rooms } from "@/data/sampleData";
import { notFound } from "next/navigation";
import RoomGallery from "@/components/RoomGallery";
import BookingForm from "@/components/BookingForm";
import {
  Users,
  Maximize,
  Bed,
  Wifi,
  Coffee,
  Wind,
  Tv,
  Shield,
  Star,
} from "lucide-react";
import Link from "next/link";

import { useParams } from "next/navigation";

export default function RoomDetailPage() {
  const params = useParams<{ id: string }>();

  const room = rooms.find((r) => r.id === parseInt(params.id));

  if (!room) {
    notFound();
  }

  const amenityIcons = {
    WiFi: Wifi,
    "Free WiFi": Wifi,
    "Coffee Maker": Coffee,
    "Nespresso Machine": Coffee,
    "Air Conditioning": Wind,
    TV: Tv,
    "Flat Screen TV": Tv,
    "Smart TV": Tv,
    Safe: Shield,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="text-sm breadcrumbs">
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/rooms">Rooms</Link>
              </li>
              <li>{room.name}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Room Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">{room.name}</h1>
              <div className="flex items-center gap-4 text-gray-600">
                <span className="flex items-center gap-1">
                  <Star className="fill-yellow-400 text-yellow-400" size={18} />
                  {room.rating} ({room.reviews} reviews)
                </span>
                <span className="flex items-center gap-1">
                  <Users size={18} />
                  Up to {room.maxGuests} guests
                </span>
                <span className="flex items-center gap-1">
                  <Maximize size={18} />
                  {room.size}m²
                </span>
              </div>
            </div>
            {room.available ? (
              <div className="badge badge-success text-white mt-4 md:mt-0">
                Available
              </div>
            ) : (
              <div className="badge badge-error text-white mt-4 md:mt-0">
                Fully Booked
              </div>
            )}
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-8">
          <RoomGallery images={room.images} roomName={room.name} />
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">About This Room</h2>
              <p className="text-gray-600 leading-relaxed">
                {room.description}
              </p>
            </div>

            {/* Room Details */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">Room Details</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Bed className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold">Bed Type</h3>
                    <p className="text-gray-600">{room.bedType}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold">Maximum Occupancy</h3>
                    <p className="text-gray-600">{room.maxGuests} guests</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Maximize className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold">Room Size</h3>
                    <p className="text-gray-600">{room.size} square meters</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">Amenities</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {room.amenities.map((amenity, index) => {
                  const key = Object.keys(amenityIcons).find((k) =>
                    amenity.includes(k)
                  ) as keyof typeof amenityIcons | undefined;
                  const IconComponent = key ? amenityIcons[key] : Wifi;

                  return (
                    <div key={index} className="flex items-center gap-3">
                      <IconComponent className="text-primary" size={20} />
                      <span>{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Policies */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">Policies</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Check-in / Check-out</h3>
                  <p className="text-gray-600">
                    Check-in: 2:00 PM | Check-out: 12:00 PM
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Cancellation</h3>
                  <p className="text-gray-600">
                    Free cancellation up to 7 days before arrival. Cancellations
                    within 7 days will be charged 50% of the total booking.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Children & Extra Beds</h3>
                  <p className="text-gray-600">
                    Children are welcome. Extra beds available upon request
                    (additional charges may apply).
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Pets</h3>
                  <p className="text-gray-600">
                    Pets are not allowed (except service animals).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div className="lg:col-span-1">
            <BookingForm room={room} />
          </div>
        </div>

        {/* Similar Rooms */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold mb-6">You Might Also Like</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {rooms
              .filter((r) => r.id !== room.id)
              .slice(0, 3)
              .map((similarRoom) => (
                <Link
                  key={similarRoom.id}
                  href={`/rooms/${similarRoom.id}`}
                  className="card bg-white shadow-xl hover:shadow-2xl transition"
                >
                  <figure className="relative h-48">
                    <img
                      src={similarRoom.images[0]}
                      alt={similarRoom.name}
                      className="w-full h-full object-cover"
                    />
                  </figure>
                  <div className="card-body">
                    <h3 className="card-title text-lg">{similarRoom.name}</h3>
                    <p className="text-sm text-gray-600">
                      {similarRoom.shortDescription}
                    </p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xl font-bold text-primary">
                        ${similarRoom.price}
                        <span className="text-sm font-normal">/night</span>
                      </span>
                      <span className="text-sm flex items-center gap-1">
                        <Star
                          className="fill-yellow-400 text-yellow-400"
                          size={14}
                        />
                        {similarRoom.rating}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
