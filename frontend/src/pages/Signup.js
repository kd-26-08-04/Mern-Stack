import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup(){
  const [role,setRole]=useState('user');
  const [form,setForm]=useState({name:'',email:'',password:'',shopName:'',address:'',contactNumber:'',whatsapp:''});
  const [images,setImages]=useState([]);
  const [loading,setLoading]=useState(false);
  const nav = useNavigate();

  function onFile(e){
    setImages(e.target.files);
  }

  async function submit(e){
    e.preventDefault();
    setLoading(true);
    const fd = new FormData();
    Object.keys(form).forEach(k=>fd.append(k, form[k]));
    fd.append('role', role);
    for(let i=0;i<images.length && i<2;i++) fd.append('images', images[i]);
    try{
      await axios.post('/api/auth/signup', fd);
      alert('Registered. Please sign in.');
      nav('/signin');
    }catch(err){
      alert(err.response?.data?.message || 'Error');
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-md shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Create account</h2>
            <p className="text-sm text-gray-600 mt-1">Join ShopRating to discover and rate shops around you.</p>
          </div>

          <div className="p-6">
            {/* Role toggle */}
            <div className="inline-flex rounded-md shadow-sm mb-6" role="group">
              <button type="button"
                className={`px-4 py-2 text-sm font-medium border ${role==='user'?'bg-yellow-400 text-black':'bg-white text-gray-700'} rounded-l-md`}
                onClick={()=>setRole('user')}
              >
                Normal User
              </button>
              <button type="button"
                className={`px-4 py-2 text-sm font-medium border -ml-px ${role==='store'?'bg-yellow-400 text-black':'bg-white text-gray-700'} rounded-r-md`}
                onClick={()=>setRole('store')}
              >
                Store Owner
              </button>
            </div>

            <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                  placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
              </div>
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                  placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
              </div>
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <input type="password" className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                  placeholder="Create a password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
              </div>

              {role==='store' && (
                <>
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700">Shop Name</label>
                    <input className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                      value={form.shopName} onChange={e=>setForm({...form,shopName:e.target.value})} />
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700">Address</label>
                    <input className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                      value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700">Contact Number</label>
                    <input className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                      value={form.contactNumber} onChange={e=>setForm({...form,contactNumber:e.target.value})} />
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700">WhatsApp</label>
                    <input className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                      value={form.whatsapp} onChange={e=>setForm({...form,whatsapp:e.target.value})} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Shop Images (up to 2)</label>
                    <input type="file" accept="image/*" multiple onChange={onFile} className="mt-1 block w-full text-sm text-gray-700" />
                  </div>
                </>
              )}

              <div className="md:col-span-2">
                <button disabled={loading} className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:opacity-70 text-black font-semibold px-4 py-2.5 rounded">
                  {loading ? 'Creating account...' : 'Create your account'}
                </button>
              </div>
            </form>

            <div className="mt-6 text-sm text-gray-700">
              Already have an account?{' '}
              <Link to="/signin" className="text-blue-600 hover:underline">Sign in</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
