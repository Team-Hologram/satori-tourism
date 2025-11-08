'use client';

import { useState } from 'react';
import SearchBar from './SearchBar';

export default function Hero() {
  return (
    <div className="relative h-[600px] md:h-[700px] flex items-center justify-center bg-black overflow-hidden">
      {/* Background Image */}
      {/* <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920)',
        }}
      >
      </div> */}
      <video autoPlay muted loop className='absolute inset-0 w-full object-cover'>
        <source src='/videos/3.mp4' type='video/mp4' />
      </video>

      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to The Satori Bay
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          Where Luxury Meets Serenity on Sri Lanka&apos;s Southern Coast
        </p>
        
        {/* Search Bar */}
        <SearchBar />
      </div>
    </div>
  );
}