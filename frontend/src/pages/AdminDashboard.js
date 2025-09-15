import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function AdminDashboard(){
  const [stats,setStats]=useState({});
  const token = localStorage.getItem('token');

  useEffect(()=>{ axios.get('/api/admin/stats', { headers:{ Authorization: 'Bearer '+token }}).then(r=> setStats(r.data)).catch(()=>{}); },[]);

  return (
    <div>
      <h1 className="text-3xl">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="p-4 bg-gray-800 rounded">Total Shops: {stats.totalShops}</div>
        <div className="p-4 bg-gray-800 rounded">Total Normal Users: {stats.totalUsers}</div>
        <div className="p-4 bg-gray-800 rounded">Top Shop: {stats.topShop?.[0]?.shopName || 'N/A'}</div>
      </div>
    </div>
  );
}
