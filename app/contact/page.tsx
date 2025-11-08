'use client';

import { useState } from 'react';
import { hotelInfo } from '@/data/sampleData';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon. (This is a demo)');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl">We'd love to hear from you</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* Phone */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Phone</h3>
                  <p className="text-gray-600 mb-1">{hotelInfo.contact.phone}</p>
                  <p className="text-sm text-gray-500">Available 24/7</p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Email</h3>
                  <p className="text-gray-600 mb-1">{hotelInfo.contact.email}</p>
                  <p className="text-sm text-gray-500">We'll respond within 24 hours</p>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Address</h3>
                  <p className="text-gray-600">
                    {hotelInfo.location.address}<br />
                    {hotelInfo.location.city}, {hotelInfo.location.region}<br />
                    {hotelInfo.location.country}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Clock className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Reception Hours</h3>
                  <p className="text-gray-600">
                    24 hours a day<br />
                    7 days a week
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="form-control flex gap-2 flex-wrap">
                    <label className="label">
                      <span className="label-text">Full Name *</span>
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="input input-bordered"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-control flex gap-2 flex-wrap">
                    <label className="label">
                      <span className="label-text">Email *</span>
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="input input-bordered"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="form-control flex gap-2 flex-wrap">
                    <label className="label">
                      <span className="label-text">Phone</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 234 567 8900"
                      className="input input-bordered"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-control flex gap-2 flex-wrap">
                    <label className="label">
                      <span className="label-text">Subject *</span>
                    </label>
                    <select
                      className="select select-bordered"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="booking">Booking Inquiry</option>
                      <option value="general">General Question</option>
                      <option value="feedback">Feedback</option>
                      <option value="event">Event Planning</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-control flex gap-2 flex-wrap">
                  <label className="label">
                    <span className="label-text">Message *</span>
                  </label>
                  <textarea
                    className="textarea textarea-bordered h-32"
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary text-white w-full md:w-auto">
                  <Send size={20} />
                  Send Message
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="mt-8 h-96 rounded-lg overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63404.47234866878!2d80.76!3d6.02!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3bd0c2e8d8f6d%3A0x3d1e0f0e0e0e0e0e!2sTangalle%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="collapse collapse-plus bg-white shadow-md">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-xl font-medium">
                What are your check-in and check-out times?
              </div>
              <div className="collapse-content">
                <p>Check-in is at 2:00 PM and check-out is at 12:00 PM. Early check-in and late check-out are subject to availability.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-white shadow-md">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-xl font-medium">
                Do you offer airport transfers?
              </div>
              <div className="collapse-content">
                <p>Yes, we offer airport transfer services from Mattala Rajapaksa International Airport. Please contact us to arrange pickup.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-white shadow-md">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-xl font-medium">
                Is breakfast included?
              </div>
              <div className="collapse-content">
                <p>Breakfast is included with Premium Suite, Family Villa, and Honeymoon Suite bookings. For other rooms, it can be added for $20 per person.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-white shadow-md">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-xl font-medium">
                What is your cancellation policy?
              </div>
              <div className="collapse-content">
                <p>Free cancellation up to 7 days before arrival. Cancellations within 7 days will be charged 50% of the total booking amount.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}