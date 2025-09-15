import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function StoreProfile(){
  const [form, setForm] = useState({ shopName:'', address:'', contactNumber:'', whatsapp:'', notes:'' });
  const [existingImages, setExistingImages] = useState([]); // gallery
  const [mainImage, setMainImage] = useState(null);
  const [ownerImage, setOwnerImage] = useState(null);
  const [images, setImages] = useState([]); // up to 5
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token) return;
    axios.get('/api/shops/me/own', { headers:{ Authorization:'Bearer '+token }})
      .then(r=>{
        if(r.data){
          const s = r.data;
          setForm({
            shopName: s.shopName || '',
            address: s.address || '',
            contactNumber: s.contactNumber || '',
            whatsapp: s.whatsapp || '',
            notes: s.notes || ''
          });
          setExistingImages(s.images || []);
        }
      })
      .catch(()=>{});
  },[]);

  function onFiles(e){
    setImages(Array.from(e.target.files || []).slice(0,5));
  }

  async function submit(e){
    e.preventDefault();
    const token = localStorage.getItem('token');
    if(!token) return alert('Please sign in');
    setLoading(true);
    try{
      const fd = new FormData();
      Object.keys(form).forEach(k=> fd.append(k, form[k]));
      if(mainImage) fd.append('mainImage', mainImage);
      if(ownerImage) fd.append('ownerImage', ownerImage);
      images.forEach(im=> fd.append('images', im));
      fd.append('existingImages', JSON.stringify(existingImages));
      const res = await axios.post('/api/shops/me/own', fd, { headers:{ Authorization:'Bearer '+token }});
      alert('Saved');
      const s = res.data.shop;
      setExistingImages(s.images || []);
    }catch(err){
      alert(err.response?.data?.message || 'Error');
    }finally{
      setLoading(false);
    }
  }

  function removeExisting(index){
    setExistingImages(prev => prev.filter((_,i)=> i!==index));
  }

  return (
    <div className="bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-md shadow p-6">
          <h1 className="text-2xl font-bold">Store Profile</h1>
          <p className="text-sm text-gray-600">Add or edit your store information, images, and details.</p>

          <form onSubmit={submit} className="mt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Shop Name</label>
                <input className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                       value={form.shopName} onChange={e=>setForm({...form, shopName:e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Address</label>
                <input className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                       value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Contact Number</label>
                <input className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                       value={form.contactNumber} onChange={e=>setForm({...form, contactNumber:e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">WhatsApp</label>
                <input className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                       value={form.whatsapp} onChange={e=>setForm({...form, whatsapp:e.target.value})} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Information Notes</label>
              <textarea className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                        rows={4} value={form.notes} onChange={e=>setForm({...form, notes:e.target.value})} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Main Image</label>
                <input type="file" accept="image/*" onChange={e=>setMainImage(e.target.files?.[0]||null)} className="mt-1 block w-full text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Store Owner Image</label>
                <input type="file" accept="image/*" onChange={e=>setOwnerImage(e.target.files?.[0]||null)} className="mt-1 block w-full text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Gallery Images (up to 5)</label>
              <input type="file" accept="image/*" multiple onChange={onFiles} className="mt-1 block w-full text-sm" />
            </div>

            {existingImages?.length>0 && (
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">Existing Gallery</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {existingImages.map((im,i)=> (
                    <div key={i} className="relative group">
                      <img src={'/'+im} alt="" className="w-full aspect-square object-cover rounded" />
                      <button type="button" onClick={()=>removeExisting(i)}
                        className="absolute top-2 right-2 bg-white/90 hover:bg-white text-xs px-2 py-1 rounded shadow">Remove</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2">
              <button disabled={loading} className="bg-yellow-400 hover:bg-yellow-500 disabled:opacity-70 text-black font-semibold px-6 py-2.5 rounded">
                {loading? 'Saving...' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}