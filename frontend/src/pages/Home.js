import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Home() {
  const [shops, setShops] = useState([]);

  useEffect(() => {
    axios
      .get('/api/shops')
      .then((r) => setShops(r.data))
      .catch(() => {});
  }, []);

  const featured = useMemo(() => shops.slice(0, 6), [shops]);

  return (
    <div className="min-h-screen">
      {/* Hero banner */}
      <section className="bg-gradient-to-b from-yellow-300 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-white rounded-md shadow flex flex-col md:flex-row overflow-hidden">
            <div className="p-6 md:w-1/2">
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Welcome to ShopRating
              </h1>
              <p className="mt-3 text-gray-700">
                Discover top-rated local shops, compare reviews, and share your
                experience. Your guide to the best service around you.
              </p>
              <div className="mt-6 flex gap-3">
                <Link
                  to="/signup"
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-5 py-2 rounded"
                >
                  Create account
                </Link>
                <Link
                  to="/signin"
                  className="bg-gray-900 hover:bg-black text-white font-semibold px-5 py-2 rounded"
                >
                  Sign in
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 bg-cover bg-center min-h-[220px]" style={{backgroundImage: `url('https://images.unsplash.com/photo-1515165562835-c3b8c8e69f1b?q=80&w=1200&auto=format&fit=crop')`}} />
          </div>
        </div>
      </section>

      {/* Quick categories strip */}
      <section className="bg-white border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-3 overflow-x-auto text-sm">
          {['Electronics', 'Grocery', 'Fashion', 'Beauty', 'Home', 'Automotive', 'Sports', 'Books'].map((c) => (
            <button key={c} className="px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 whitespace-nowrap">
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Product grid (shops) */}
      <section className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-2xl font-bold mb-4">Recommended for you</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featured.map((s) => (
              <ShopCard key={s._id} shop={s} />)
            )}
          </div>

          {shops.length > 6 && (
            <>
              <h3 className="text-xl font-semibold mt-10 mb-4">More shops</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {shops.slice(6).map((s) => (
                  <ShopCard key={s._id} shop={s} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

function Stars({ value = 0 }) {
  const full = Math.round(value);
  const stars = new Array(5).fill(0).map((_, i) => (i < full ? '★' : '☆'));
  return (
    <span className="text-yellow-500 tracking-tight" aria-label={`Rating ${value} out of 5`}>
      {stars.join(' ')}
    </span>
  );
}

function ShopCard({ shop }) {
  const img = shop?.images?.[0] ? '/' + shop.images[0] : 'https://via.placeholder.com/400x300?text=Shop+Image';
  const rating = Number(shop?.avgRating || 0);
  const count = shop?.ratingCount ?? shop?.reviews?.length ?? 0;
  const top = rating >= 4.5;

  return (
    <div className="bg-white rounded-md shadow hover:shadow-lg transition overflow-hidden flex flex-col">
      <div className="relative">
        <img src={img} alt={shop?.shopName || 'Shop'} className="w-full h-44 object-cover" />
        {top && (
          <span className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-semibold px-2 py-1 rounded">
            Top rated
          </span>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold line-clamp-2 min-h-[3rem]">{shop?.shopName}</h3>
        <div className="mt-2 flex items-center gap-2">
          <Stars value={rating} />
          <span className="text-sm text-gray-600">{rating.toFixed(1)} ({count})</span>
        </div>
        {shop?.address && (
          <div className="text-sm text-gray-600 mt-2 line-clamp-2">{shop.address}</div>
        )}
        <div className="mt-auto pt-4">
          <Link
            to={`/shop/${shop?._id}`}
            className="w-full inline-flex justify-center items-center bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-4 py-2 rounded"
          >
            See details
          </Link>
        </div>
      </div>
    </div>
  );
}
