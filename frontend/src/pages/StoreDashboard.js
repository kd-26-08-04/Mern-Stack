import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function StoreDashboard(){
  const [shop, setShop] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(()=>{
    if(!token) return;
    axios.get('/api/shops/me/own', { headers:{ Authorization:'Bearer '+token }})
      .then(r=> setShop(r.data || null))
      .catch(()=>{});
  },[token]);

  const ownerImg = shop?.ownerImage ? '/'+shop.ownerImage : 'https://via.placeholder.com/120?text=Owner';
  const mainImg = shop?.mainImage ? '/'+shop.mainImage : 'https://via.placeholder.com/600x300?text=Main+Image';
  const gallery = shop?.images || [];

  return (
    <div className="bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Store Owner Dashboard</h1>
          <Link to="/profile" className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded">
            Add / Edit Store
          </Link>
        </div>

        {!shop && (
          <div className="bg-white rounded-md shadow p-6 text-center">
            <p className="text-gray-700">You have not added your store details yet.</p>
            <Link to="/profile" className="inline-block mt-4 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded">Add Store</Link>
          </div>
        )}

        {shop && (
          <div className="space-y-8">
            {/* Center owner image */}
            <div className="bg-white rounded-md shadow p-6 text-center">
              <img src={ownerImg} alt="Owner" className="w-28 h-28 rounded-full object-cover mx-auto border" />
              <div className="mt-3 text-lg font-semibold">{shop.shopName || 'Your Shop'}</div>
              <div className="text-sm text-gray-600">{shop.address}</div>
            </div>

            {/* Main image */}
            <div className="bg-white rounded-md shadow p-6">
              <img src={mainImg} alt="Main" className="w-full max-h-[360px] object-cover rounded" />
            </div>

            {/* Info + gallery */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-md shadow p-6">
                <h2 className="text-xl font-semibold mb-2">Store information</h2>
                <div className="text-gray-700 space-y-1 text-sm">
                  {shop.contactNumber && <div><span className="font-medium">Contact:</span> {shop.contactNumber}</div>}
                  {shop.whatsapp && <div><span className="font-medium">WhatsApp:</span> {shop.whatsapp}</div>}
                </div>
                {shop.notes && <p className="mt-4 text-gray-700 whitespace-pre-line">{shop.notes}</p>}
              </div>
              <div className="bg-white rounded-md shadow p-6">
                <h2 className="text-xl font-semibold mb-2">Gallery</h2>
                <div className="grid grid-cols-3 gap-2">
                  {gallery.map((im,i)=> (
                    <div key={i} className="group relative">
                      <img src={'/'+im} alt="" className="w-full aspect-square object-cover rounded" />
                      {/* Hover zoom */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center opacity-0 group-hover:opacity-100 rounded">
                        <img src={'/'+im} alt="" className="max-h-64 object-contain rounded shadow-lg" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Ratings summary */}
            <div className="bg-white rounded-md shadow p-6">
              <h2 className="text-xl font-semibold mb-3">Ratings from customers</h2>
              <div className="text-gray-700">Average: {(shop.avgRating||0).toFixed(2)} / 5 — {shop.ratingCount||0} ratings</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
