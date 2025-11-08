'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { hotelInfo } from '@/data/sampleData';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex gap-4">
              <a href={`tel:${hotelInfo.contact.phone}`} className="flex items-center gap-1 hover:text-accent transition">
                <Phone size={14} />
                <span className="hidden sm:inline">{hotelInfo.contact.phone}</span>
              </a>
              <a href={`mailto:${hotelInfo.contact.email}`} className="flex items-center gap-1 hover:text-accent transition">
                <Mail size={14} />
                <span className="hidden sm:inline">{hotelInfo.contact.email}</span>
              </a>
            </div>
            <div className="text-xs">
              {hotelInfo.location.city}, {hotelInfo.location.country}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary">
            The Satori Bay
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-primary transition">Home</Link>
            <Link href="/rooms" className="hover:text-primary transition">Rooms</Link>
            <Link href="/about" className="hover:text-primary transition">About</Link>
            <Link href="/contact" className="hover:text-primary transition">Contact</Link>
            <Link href="/rooms" className="btn btn-primary text-white">Book Now</Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col gap-4">
              <Link href="/" className="hover:text-primary transition" onClick={() => setIsOpen(false)}>
                Home
              </Link>
              <Link href="/rooms" className="hover:text-primary transition" onClick={() => setIsOpen(false)}>
                Rooms
              </Link>
              <Link href="/about" className="hover:text-primary transition" onClick={() => setIsOpen(false)}>
                About
              </Link>
              <Link href="/contact" className="hover:text-primary transition" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
              <Link href="/rooms" className="btn btn-primary text-white" onClick={() => setIsOpen(false)}>
                Book Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}