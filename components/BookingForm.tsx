'use client';

import { useState, ChangeEvent, FormEvent } from 'react';
import { Calendar, Users, CreditCard } from 'lucide-react';

// 1️⃣ Define the Room type
interface Room {
  price: number;
  originalPrice?: number;
  maxGuests: number;
  // Add other fields if needed
}

// 2️⃣ Define form state type
interface FormData {
  checkIn: string;
  checkOut: string;
  guests: number;
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

// 3️⃣ Props type
interface BookingFormProps {
  room: Room;
}

export default function BookingForm({ room }: BookingFormProps) {
  const [formData, setFormData] = useState<FormData>({
    checkIn: '',
    checkOut: '',
    guests: 1,
    fullName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  // Handle input changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) : value
    }));
  };

  // Form submission
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Booking request submitted! (This is a demo)');
  };

  // Calculate nights safely
  const calculateNights = (): number => {
    if (formData.checkIn && formData.checkOut) {
      const start = new Date(formData.checkIn);
      const end = new Date(formData.checkOut);
      const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      return nights > 0 ? nights : 0;
    }
    return 0;
  };

  const nights = calculateNights();
  const subtotal = nights * room.price;
  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  return (
    <div className="card bg-base-100 shadow-xl sticky top-24">
      <div className="card-body">
        <h3 className="card-title text-2xl mb-4">Book This Room</h3>

        {/* Price */}
        <div className="bg-primary/10 p-4 rounded-lg mb-4">
          <div className="text-3xl font-bold text-primary">
            ${room.price}
            <span className="text-sm font-normal text-gray-600">/night</span>
          </div>
          {room.originalPrice && room.originalPrice > room.price && (
            <div className="text-sm text-gray-500 line-through">
              ${room.originalPrice}/night
            </div>
          )}
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Check-in */}
          <div className="form-control flex justify-between flex-wrap gap-2">
            <label className="label">
              <span className="label-text flex items-center gap-2">
                <Calendar size={16} />
                Check-in
              </span>
            </label>
            <input
              type="date"
              name="checkIn"
              className="input input-bordered"
              value={formData.checkIn}
              onChange={handleChange}
              required
            />
          </div>

          {/* Check-out */}
          <div className="form-control flex justify-between flex-wrap gap-2">
            <label className="label">
              <span className="label-text flex items-center gap-2">
                <Calendar size={16} />
                Check-out
              </span>
            </label>
            <input
              type="date"
              name="checkOut"
              className="input input-bordered"
              value={formData.checkOut}
              onChange={handleChange}
              required
            />
          </div>

          {/* Guests */}
          <div className="form-control flex justify-between flex-wrap gap-2">
            <label className="label">
              <span className="label-text flex items-center gap-2">
                <Users size={16} />
                Guests
              </span>
            </label>
            <select
              name="guests"
              className="select select-bordered"
              value={formData.guests}
              onChange={handleChange}
            >
              {[...Array(room.maxGuests)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>

          {/* Price Breakdown */}
          {nights > 0 && (
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span>${room.price} × {nights} nights</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Taxes & fees</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Guest Info */}
          <div className="divider">Guest Information</div>

          <div className="form-control flex justify-between flex-wrap gap-2">
            <label className="label"><span className="label-text">Full Name</span></label>
            <input
              type="text"
              name="fullName"
              placeholder="John Doe"
              className="input input-bordered"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-control flex justify-between flex-wrap gap-2">
            <label className="label"><span className="label-text">Email</span></label>
            <input
              type="email"
              name="email"
              placeholder="john@example.com"
              className="input input-bordered"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-control flex justify-between flex-wrap gap-2">
            <label className="label"><span className="label-text">Phone</span></label>
            <input
              type="tel"
              name="phone"
              placeholder="+1 234 567 8900"
              className="input input-bordered"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text">Special Requests (Optional)</span></label>
            <textarea
              name="specialRequests"
              className="textarea textarea-bordered w-full mt-2"
              placeholder="Any special requirements?"
              value={formData.specialRequests}
              onChange={handleChange}
              rows={3}
            />
          </div>

          <button type="submit" className="btn btn-primary w-full text-white flex items-center justify-center gap-2">
            <CreditCard size={20} /> Reserve Now
          </button>

          <p className="text-xs text-center text-gray-500">
            Free cancellation up to 7 days before check-in
          </p>
        </form>
      </div>
    </div>
  );
}
