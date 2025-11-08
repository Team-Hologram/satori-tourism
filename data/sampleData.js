export const hotelInfo = {
  name: "The Satori Bay",
  tagline: "Where Luxury Meets Serenity",
  description: "Nestled along the pristine shores of Tangalle on Sri Lanka's enchanting Southern Coast, The Satori Bay offers an unparalleled blend of luxury, comfort, and natural beauty. Experience world-class hospitality in a tropical paradise.",
  location: {
    address: "Beach Road, Tangalle",
    city: "Tangalle",
    region: "Southern Coast",
    country: "Sri Lanka",
    coordinates: {
      lat: 6.0234,
      lng: 80.7977
    }
  },
  contact: {
    phone: "+94 47 222 0100",
    email: "reservations@satoribay.lk",
    whatsapp: "+94 77 123 4567"
  },
  rating: 4.8,
  totalReviews: 1247,
  checkIn: "2:00 PM",
  checkOut: "12:00 PM"
};

export const amenities = [
  { icon: "Wifi", name: "Free WiFi", description: "High-speed internet throughout" },
  { icon: "Waves", name: "Beach Access", description: "Private beach area" },
  { icon: "UtensilsCrossed", name: "Restaurant & Bar", description: "Multiple dining options" },
  { icon: "Dumbbell", name: "Fitness Center", description: "24/7 gym access" },
  { icon: "Sparkles", name: "Spa & Wellness", description: "Full-service spa" },
  { icon: "Car", name: "Free Parking", description: "On-site parking available" },
  { icon: "Wind", name: "Air Conditioning", description: "Climate controlled rooms" },
  { icon: "Users", name: "Concierge", description: "24/7 guest services" },
  { icon: "Shirt", name: "Laundry Service", description: "Daily housekeeping" },
  { icon: "Coffee", name: "Room Service", description: "24-hour service" },
  { icon: "WavesLadder", name: "Pool", description: "Infinity pool with ocean view" },
  { icon: "Kayak", name: "Water Sports", description: "Surfing, diving, snorkeling" }
];

export const rooms = [
  {
    id: 1,
    name: "Deluxe Ocean View Room",
    slug: "deluxe-ocean-view",
    description: "Wake up to breathtaking ocean views in our spacious Deluxe Ocean View Room. Perfect for couples seeking a romantic getaway.",
    shortDescription: "Spacious room with stunning ocean views and private balcony",
    price: 150,
    originalPrice: 200,
    currency: "USD",
    maxGuests: 2,
    size: 35,
    bedType: "King Bed",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800"
    ],
    amenities: [
      "Ocean View",
      "Private Balcony",
      "King Size Bed",
      "Free WiFi",
      "Air Conditioning",
      "Mini Bar",
      "Safe",
      "Coffee Maker",
      "Rain Shower",
      "Premium Toiletries",
      "Flat Screen TV",
      "Work Desk"
    ],
    available: true,
    rating: 4.7,
    reviews: 234
  },
  {
    id: 2,
    name: "Premium Suite",
    slug: "premium-suite",
    description: "Indulge in ultimate luxury with our Premium Suite featuring a separate living area, private terrace, and panoramic ocean views.",
    shortDescription: "Luxurious suite with living area and panoramic views",
    price: 280,
    originalPrice: 350,
    currency: "USD",
    maxGuests: 3,
    size: 65,
    bedType: "King Bed + Sofa Bed",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800"
    ],
    amenities: [
      "Panoramic Ocean View",
      "Private Terrace",
      "Separate Living Area",
      "King Size Bed",
      "Sofa Bed",
      "Free WiFi",
      "Air Conditioning",
      "Premium Mini Bar",
      "Nespresso Machine",
      "Safe",
      "Jacuzzi Bathtub",
      "Rain Shower",
      "Premium Toiletries",
      "Smart TV",
      "Work Desk",
      "Complimentary Breakfast"
    ],
    available: true,
    rating: 4.9,
    reviews: 189
  },
  {
    id: 3,
    name: "Garden View Double",
    slug: "garden-view-double",
    description: "A cozy retreat surrounded by lush tropical gardens. Perfect for travelers seeking tranquility and natural beauty.",
    shortDescription: "Peaceful room overlooking tropical gardens",
    price: 120,
    originalPrice: 160,
    currency: "USD",
    maxGuests: 2,
    size: 30,
    bedType: "Queen Bed",
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800"
    ],
    amenities: [
      "Garden View",
      "Private Balcony",
      "Queen Size Bed",
      "Free WiFi",
      "Air Conditioning",
      "Mini Fridge",
      "Safe",
      "Coffee Maker",
      "Shower",
      "Toiletries",
      "Flat Screen TV"
    ],
    available: true,
    rating: 4.6,
    reviews: 312
  },
  {
    id: 4,
    name: "Family Villa",
    slug: "family-villa",
    description: "Spacious two-bedroom villa perfect for families. Features include a private pool, full kitchen, and direct beach access.",
    shortDescription: "Two-bedroom villa with private pool and beach access",
    price: 450,
    originalPrice: 550,
    currency: "USD",
    maxGuests: 6,
    size: 120,
    bedType: "2 King Beds + 2 Single Beds",
    images: [
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
      "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?w=800",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800"
    ],
    amenities: [
      "Private Pool",
      "Beach Access",
      "2 Bedrooms",
      "Full Kitchen",
      "Living Room",
      "Dining Area",
      "Private Garden",
      "2 Bathrooms",
      "Free WiFi",
      "Air Conditioning",
      "Premium Mini Bar",
      "BBQ Grill",
      "Safe",
      "Washer/Dryer",
      "Smart TV",
      "Complimentary Breakfast",
      "Butler Service"
    ],
    available: true,
    rating: 4.9,
    reviews: 156
  },
  {
    id: 5,
    name: "Standard Room",
    slug: "standard-room",
    description: "Comfortable and well-appointed room offering excellent value. Perfect for solo travelers or couples on a budget.",
    shortDescription: "Cozy room with all essential amenities",
    price: 90,
    originalPrice: 120,
    currency: "USD",
    maxGuests: 2,
    size: 25,
    bedType: "Double Bed",
    images: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800",
      "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=800",
      "https://images.unsplash.com/photo-1631049552240-59c37f38802b?w=800",
      "https://images.unsplash.com/photo-1590490359683-658d3d23f972?w=800"
    ],
    amenities: [
      "City View",
      "Double Bed",
      "Free WiFi",
      "Air Conditioning",
      "Mini Fridge",
      "Safe",
      "Shower",
      "Toiletries",
      "TV",
      "Daily Housekeeping"
    ],
    available: true,
    rating: 4.5,
    reviews: 428
  },
  {
    id: 6,
    name: "Honeymoon Suite",
    slug: "honeymoon-suite",
    description: "Romance redefined. Our Honeymoon Suite offers privacy, luxury, and unforgettable ocean views with special amenities for couples.",
    shortDescription: "Romantic suite designed for couples with special touches",
    price: 320,
    originalPrice: 400,
    currency: "USD",
    maxGuests: 2,
    size: 55,
    bedType: "King Bed",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800",
      "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=800"
    ],
    amenities: [
      "Ocean View",
      "Private Balcony",
      "King Size Bed",
      "Jacuzzi Bathtub",
      "Champagne on Arrival",
      "Rose Petals Decoration",
      "Free WiFi",
      "Air Conditioning",
      "Premium Mini Bar",
      "Nespresso Machine",
      "Safe",
      "Rain Shower",
      "Luxury Toiletries",
      "Smart TV",
      "Complimentary Breakfast",
      "Couples Spa Discount"
    ],
    available: true,
    rating: 5.0,
    reviews: 98
  }
];

export const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    country: "United States",
    rating: 5,
    date: "2024-01-15",
    title: "Perfect Honeymoon Destination",
    comment: "The Satori Bay exceeded all our expectations! The staff was incredibly attentive, the room was spotless with amazing ocean views, and the food was exceptional. We spent our honeymoon here and it was absolutely perfect.",
    roomType: "Honeymoon Suite",
    helpful: 24
  },
  {
    id: 2,
    name: "James Mitchell",
    country: "United Kingdom",
    rating: 4.5,
    date: "2024-01-10",
    title: "Excellent Stay",
    comment: "Beautiful property right on the beach. The infinity pool is stunning, and the sunset views are breathtaking. Only minor issue was WiFi speed in the room, but everything else was top-notch.",
    roomType: "Deluxe Ocean View Room",
    helpful: 18
  },
  {
    id: 3,
    name: "Emma Schmidt",
    country: "Germany",
    rating: 5,
    date: "2024-01-05",
    title: "A Slice of Paradise",
    comment: "Absolutely loved our stay! The beach is pristine, staff is friendly and helpful, and the spa treatments were divine. We've already booked our next visit!",
    roomType: "Premium Suite",
    helpful: 31
  },
  {
    id: 4,
    name: "Michael Chen",
    country: "Australia",
    rating: 4,
    date: "2023-12-28",
    title: "Great Family Vacation",
    comment: "We stayed in the Family Villa with our kids and it was perfect. Plenty of space, private pool was a hit, and the kids club kept them entertained. Highly recommend for families!",
    roomType: "Family Villa",
    helpful: 15
  },
  {
    id: 5,
    name: "Sophie Dubois",
    country: "France",
    rating: 5,
    date: "2023-12-20",
    title: "Magnifique!",
    comment: "Everything about this hotel is wonderful. The location, the service, the rooms, the food - all exceptional. The sunset dinner on the beach was a highlight of our trip to Sri Lanka.",
    roomType: "Premium Suite",
    helpful: 27
  }
];

export const faqs = [
  {
    question: "What are the check-in and check-out times?",
    answer: "Check-in time is 2:00 PM and check-out time is 12:00 PM. Early check-in and late check-out are subject to availability and may incur additional charges."
  },
  {
    question: "Is breakfast included in the room rate?",
    answer: "Breakfast is included with Premium Suite, Family Villa, and Honeymoon Suite bookings. For other room types, breakfast can be added for $20 per person per day."
  },
  {
    question: "Do you offer airport transfers?",
    answer: "Yes, we offer airport transfer services from Mattala Rajapaksa International Airport (approximately 45 minutes away). Please contact us to arrange pickup at least 24 hours before arrival."
  },
  {
    question: "What is your cancellation policy?",
    answer: "Free cancellation up to 7 days before arrival. Cancellations made within 7 days of arrival will be charged 50% of the total booking amount. No-shows will be charged 100%."
  },
  {
    question: "Are pets allowed?",
    answer: "Unfortunately, we do not allow pets at The Satori Bay, with the exception of service animals."
  },
  {
    question: "What activities are available nearby?",
    answer: "We offer water sports, surfing lessons, snorkeling, diving trips, turtle watching, visits to nearby temples, and cooking classes. Our concierge can help arrange all activities."
  }
];

export const experiences = [
  {
    id: 1,
    name: "Sunset Dining",
    description: "Romantic beachfront dinner with personalized menu",
    price: 150,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800"
  },
  {
    id: 2,
    name: "Ayurvedic Spa",
    description: "Traditional Sri Lankan wellness treatments",
    price: 80,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800"
  },
  {
    id: 3,
    name: "Surfing Lessons",
    description: "Professional instruction for all skill levels",
    price: 60,
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800"
  },
  {
    id: 4,
    name: "Turtle Watching",
    description: "Visit nearby turtle hatchery and beach",
    price: 40,
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800"
  }
];