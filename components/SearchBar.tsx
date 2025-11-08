'use client';

import { useState } from 'react';
import { Search, Calendar, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SearchBar() {
  const router = useRouter();
  const [searchData, setSearchData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 2,
  });

  const handleSearch = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    router.push('/rooms');
  };

  return (
    <div className="bg-white rounded-lg shadow-2xl p-4 md:p-6 max-w-4xl mx-auto" data-theme="light">
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Check In */}
        <div className="form-control">
          <label className="label">
            <span className="label-text flex items-center gap-2">
              <Calendar size={16} />
              Check In
            </span>
          </label>
          <input
            type="date"
            className="input input-bordered w-full"
            value={searchData.checkIn}
            onChange={(e) => setSearchData({ ...searchData, checkIn: e.target.value })}
            required
          />
        </div>

        {/* Check Out */}
        <div className="form-control">
          <label className="label">
            <span className="label-text flex items-center gap-2">
              <Calendar size={16} />
              Check Out
            </span>
          </label>
          <input
            type="date"
            className="input input-bordered w-full"
            value={searchData.checkOut}
            onChange={(e) => setSearchData({ ...searchData, checkOut: e.target.value })}
            required
          />
        </div>

        {/* Guests */}
        <div className="form-control">
          <label className="label">
            <span className="label-text flex items-center gap-2">
              <Users size={16} />
              Guests
            </span>
          </label>
          <select
            className="select select-bordered w-full"
            value={searchData.guests}
            onChange={(e) => setSearchData({ ...searchData, guests: parseInt(e.target.value) })}
          >
            {[1, 2, 3, 4, 5, 6].map(num => (
              <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <div className="form-control">
          <label className="label">
            <span className="label-text opacity-0">Search</span>
          </label>
          <button type="submit" className="btn btn-primary text-white w-full">
            <Search size={20} />
            Search
          </button>
        </div>
      </form>
    </div>
  );
}