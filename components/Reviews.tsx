import { Star } from 'lucide-react';
import { reviews, hotelInfo } from '@/data/sampleData';

export default function Reviews() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Guest Reviews</h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="fill-yellow-400 text-yellow-400" size={24} />
              ))}
            </div>
            <span className="text-2xl font-bold">{hotelInfo.rating}</span>
          </div>
          <p className="text-gray-600">Based on {hotelInfo.totalReviews} verified reviews</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map(review => (
            <div key={review.id} className="card bg-white shadow-lg">
              <div className="card-body">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold">{review.name}</h3>
                    <p className="text-sm text-gray-500">{review.country}</p>
                  </div>
                  <div className="badge badge-primary text-white">
                    {review.rating} ⭐
                  </div>
                </div>
                
                <h4 className="font-semibold mb-2">{review.title}</h4>
                <p className="text-gray-600 text-sm mb-4">{review.comment}</p>
                
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{review.roomType}</span>
                  <span>{new Date(review.date).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}