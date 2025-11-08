'use client';

import { useEffect , useState } from 'react';
import RoomCard from '@/components/RoomCard';
import { rooms } from '@/data/sampleData';
import { SlidersHorizontal } from 'lucide-react';

export default function RoomsPage() {
  const [filteredRooms, setFilteredRooms] = useState(rooms);
  const [filters, setFilters] = useState({
    priceRange: 'all',
    guests: 'all',
    sortBy: 'recommended'
  });

  const applyFilters = () => {
    let filtered = [...rooms];

    // Price filter
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filtered = filtered.filter(room => room.price >= min && room.price <= (max || Infinity));
    }

    // Guests filter
    if (filters.guests !== 'all') {
      filtered = filtered.filter(room => room.maxGuests >= parseInt(filters.guests));
    }

    // Sort
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // recommended (original order)
        break;
    }

    setFilteredRooms(filtered);
  };

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
  };

  // Apply filters whenever they change
  useEffect(() => {
    applyFilters();
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Rooms & Suites</h1>
          <p className="text-lg opacity-90">
            Discover the perfect accommodation for your stay at The Satori Bay
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal size={20} />
            <h2 className="text-xl font-semibold">Filter & Sort</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Price Range */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Price Range</span>
              </label>
              <select
                className="select select-bordered"
                value={filters.priceRange}
                onChange={(e) => {
                  handleFilterChange('priceRange', e.target.value);
                  applyFilters();
                }}
              >
                <option value="all">All Prices</option>
                <option value="0-150">Under $150</option>
                <option value="150-250">$150 - $250</option>
                <option value="250-350">$250 - $350</option>
                <option value="350">$350+</option>
              </select>
            </div>

            {/* Guests */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Guests</span>
              </label>
              <select
                className="select select-bordered"
                value={filters.guests}
                onChange={(e) => {
                  handleFilterChange('guests', e.target.value);
                  applyFilters();
                }}
              >
                <option value="all">Any</option>
                <option value="2">2+ Guests</option>
                <option value="3">3+ Guests</option>
                <option value="4">4+ Guests</option>
                <option value="6">6+ Guests</option>
              </select>
            </div>

            {/* Sort By */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Sort By</span>
              </label>
              <select
                className="select select-bordered"
                value={filters.sortBy}
                onChange={(e) => {
                  handleFilterChange('sortBy', e.target.value);
                  applyFilters();
                }}
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Clear Filters */}
            <div className="form-control">
              <label className="label">
                <span className="label-text opacity-0">Action</span>
              </label>
              <button
                className="btn btn-outline block"
                onClick={() => {
                  setFilters({ priceRange: 'all', guests: 'all', sortBy: 'recommended' });
                  setFilteredRooms(rooms);
                }}
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{filteredRooms.length}</span> of{' '}
            <span className="font-semibold">{rooms.length}</span> rooms
          </p>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map(room => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No rooms match your filters. Please try different criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}