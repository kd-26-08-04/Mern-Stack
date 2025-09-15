import React,{useEffect,useState} from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

export default function ShopPage(){
  const { id } = useParams();
  const [shop,setShop] = useState(null);
  const [rating,setRating] = useState(5);
  const [comment,setComment] = useState('');
  const [loading,setLoading] = useState(false);

  useEffect(()=>{ axios.get('/api/shops/'+id).then(r=> setShop(r.data)).catch(()=>{}); },[id]);

  async function submit(e){
    e.preventDefault();
    const token = localStorage.getItem('token');
    setLoading(true);
    try{
      await axios.post('/api/shops/'+id+'/review', { rating, comment }, { headers: { Authorization: 'Bearer '+token }});
      alert('Review added');
      const r = await axios.get('/api/shops/'+id); setShop(r.data);
      setComment('');
      setRating(5);
    }catch(err){
      alert(err.response?.data?.message || 'Error');
    }finally{
      setLoading(false);
    }
  }

  if(!shop) return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">Loading...</div>;
  const images = shop.images?.length ? shop.images : [];
  const avg = Number(shop.avgRating||0).toFixed(2);
  const count = shop?.ratingCount ?? shop?.reviews?.length ?? 0;

  return (
    <div className="bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <nav className="text-sm text-gray-600 mb-4">
          <Link to="/" className="hover:underline">Home</Link> <span className="mx-1">›</span> <span className="text-gray-800">{shop.shopName}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Gallery */}
          <div className="bg-white rounded-md shadow p-4">
            <div className="grid grid-cols-2 gap-3">
              {(images.length?images:['']).slice(0,4).map((im, i)=>(
                <img key={i} src={im?('/'+im):'https://via.placeholder.com/600x400?text=No+Image'} alt="" className="w-full aspect-[4/3] object-cover rounded" />
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-md shadow p-6">
            <h1 className="text-3xl font-bold">{shop.shopName}</h1>
            {shop.address && <div className="text-gray-600 mt-1">{shop.address}</div>}

            <div className="mt-3 flex items-center gap-3">
              <Stars value={Number(shop.avgRating||0)} />
              <div className="text-sm text-gray-700">{avg} ({count} ratings)</div>
            </div>

            <div className="mt-6 space-y-1 text-sm text-gray-700">
              {shop.contactNumber && <div><span className="font-medium">Contact:</span> {shop.contactNumber}</div>}
              {shop.whatsapp && <div><span className="font-medium">WhatsApp:</span> {shop.whatsapp}</div>}
            </div>
          </div>
        </div>

        {/* Reviews and Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
          {/* Reviews list */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold mb-3">Customer reviews</h2>
            <div className="space-y-3">
              {shop.reviews?.length ? shop.reviews.map((r,i)=>(
                <div key={i} className="bg-white rounded-md shadow p-4">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">{r.name}</div>
                    <Stars value={Number(r.rating||0)} />
                  </div>
                  <div className="text-gray-700 mt-2">{r.comment}</div>
                  <div className="text-xs text-gray-500 mt-1">{new Date(r.createdAt).toLocaleString()}</div>
                </div>
              )) : <div className="text-gray-600">No reviews yet.</div>}
            </div>
          </div>

          {/* Add review */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Write a review</h2>
            <form onSubmit={submit} className="bg-white rounded-md shadow p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Rating</label>
                <select value={rating} onChange={e=>setRating(Number(e.target.value))}
                        className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none">
                  {[5,4,3,2,1].map(v=> <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Comment</label>
                <textarea value={comment} onChange={e=>setComment(e.target.value)}
                          className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                          rows={4} placeholder="What did you like or dislike?" />
              </div>
              <button disabled={loading} className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:opacity-70 text-black font-semibold px-4 py-2.5 rounded">
                {loading ? 'Submitting...' : 'Submit review'}
              </button>
            </form>
          </div>
        </div>
      </div>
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
