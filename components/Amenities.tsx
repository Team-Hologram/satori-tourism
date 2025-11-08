import {
  Wifi,
  Waves,
  UtensilsCrossed,
  Dumbbell,
  Sparkles,
  Car,
  Wind,
  Users,
  Shirt,
  Coffee,
  WavesLadder,
  Kayak,
} from "lucide-react";
import { amenities } from "@/data/sampleData";

const iconMap = {
  Wifi,
  Waves,
  UtensilsCrossed,
  Dumbbell,
  Sparkles,
  Car,
  Wind,
  Users,
  Shirt,
  Coffee,
  WavesLadder,
  Kayak,
};

export default function Amenities() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">World-Class Amenities</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Everything you need for a perfect stay, from relaxation to
            adventure.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {amenities.slice(0, 12).map((amenity, index) => {
            const Icon = iconMap[amenity.icon as keyof typeof iconMap] || Wifi;

            return (
              <div
                key={index}
                className="text-center p-6 rounded-lg hover:bg-gray-50 transition"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Icon className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold mb-2">{amenity.name}</h3>
                <p className="text-sm text-gray-600">{amenity.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
