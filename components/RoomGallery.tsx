'use client';

import { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// 1️⃣ Define props type
interface RoomGalleryProps {
  images: (string | StaticImageData)[];
  roomName: string;
}

export default function RoomGallery({ images, roomName }: RoomGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | StaticImageData | null>(null);

  const handleNext = () => {
    if (!selectedImage) return;
    const currentIndex = images.indexOf(selectedImage);
    const nextIndex = (currentIndex + 1) % images.length;
    setSelectedImage(images[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedImage) return;
    const currentIndex = images.indexOf(selectedImage);
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setSelectedImage(images[prevIndex]);
  };

  return (
    <>
      {/* Thumbnail grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div
            key={index}
            className="relative h-48 cursor-pointer overflow-hidden rounded-lg hover:opacity-80 transition"
            onClick={() => setSelectedImage(image)}
          >
            <Image
              src={image}
              alt={`${roomName} - Image ${index + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>

          <button
            className="absolute left-4 text-white hover:text-gray-300"
            onClick={handlePrev}
          >
            <ChevronLeft size={48} />
          </button>

          <div className="relative w-full max-w-4xl h-[80vh]">
            <Image
              src={selectedImage}
              alt={roomName}
              fill
              className="object-contain"
            />
          </div>

          <button
            className="absolute right-4 text-white hover:text-gray-300"
            onClick={handleNext}
          >
            <ChevronRight size={48} />
          </button>
        </div>
      )}
    </>
  );
}
