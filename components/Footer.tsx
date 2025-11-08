'use client';

import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { hotelInfo } from '@/data/sampleData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral text-white">
      <div className="container mx-auto px-4 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-accent">
              The Satori Bay
            </h3>
            <p className="text-sm text-gray-300 mb-4">
              Experience luxury and serenity at Sri Lanka's premier beachfront
              resort.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-accent transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-accent transition">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/rooms" className="hover:text-accent transition">
                  Rooms & Suites
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Policies</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-accent transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPin size={18} className="flex-shrink-0 mt-1" />
                <span>
                  {hotelInfo.location.address}, {hotelInfo.location.city},{" "}
                  {hotelInfo.location.country}
                </span>
              </li>
              <li className="flex gap-2">
                <Phone size={18} className="flex-shrink-0" />
                <a
                  href={`tel:${hotelInfo.contact.phone}`}
                  className="hover:text-accent transition"
                >
                  {hotelInfo.contact.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <Mail size={18} className="flex-shrink-0" />
                <a
                  href={`mailto:${hotelInfo.contact.email}`}
                  className="hover:text-accent transition"
                >
                  {hotelInfo.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} The Satori Bay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

