import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Signin(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [loading,setLoading]=useState(false);
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    setLoading(true);
    try{
      const res = await axios.post('/api/auth/signin',{ email, password });
      localStorage.setItem('token', res.data.token);
      const role = res.data.user.role;
      if(role==='admin') nav('/admin');
      else if(role==='store') nav('/store');
      else nav('/');
    }catch(err){
      alert(err.response?.data?.message || 'Error');
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="hidden md:block bg-cover bg-center rounded-md shadow min-h-[360px]"
             style={{backgroundImage: `url('https://images.unsplash.com/photo-1521335629791-ce4aec67dd53?q=80&w=1200&auto=format&fit=crop')`}}>
        </div>
        <div className="bg-white rounded-md shadow p-6">
          <h2 className="text-2xl font-bold">Sign in</h2>
          <p className="text-sm text-gray-600 mt-1">Welcome back. Please enter your details.</p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                     placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input type="password" className="mt-1 w-full p-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                     placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} />
            </div>
            <button disabled={loading} className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:opacity-70 text-black font-semibold px-4 py-2.5 rounded">
              {loading ? 'Signing in...' : 'Continue'}
            </button>
          </form>
          <div className="mt-6 text-sm text-gray-700">
            New to ShopRating?{' '}
            <Link to="/signup" className="text-blue-600 hover:underline">Create your account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
