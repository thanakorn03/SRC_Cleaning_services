import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API_URL = 'http://127.0.0.1:5000/api';

const History = () => {
  const { user } = useContext(AuthContext);
  const [search, setSearch] = useState(user?.fullname || user?.phone || '');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBookings(search);
  }, [user]);

  const fetchBookings = async (query = '') => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/bookings`, {
        params: { search: query }
      });
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBookings(search);
  };

  return (
    <div className="container mx-auto p-4 py-10 max-w-5xl">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-black text-gray-800 tracking-tight mb-2">ประวัติการจองทั้งหมด</h1>
        <p className="text-gray-500">ตรวจสอบสถานะการให้บริการของคุณได้ที่นี่</p>
      </div>
      
      <div className="flex justify-center mb-12">
        <form onSubmit={handleSearch} className="flex w-full max-w-lg shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          <input 
            type="text" placeholder="ค้นหาด้วยชื่อ หรือ เบอร์โทร..." 
            className="p-4 md:p-5 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white text-lg"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button type="submit" className="bg-blue-600 text-white px-6 md:px-10 font-bold hover:bg-blue-700 transition flex items-center justify-center">
            <span className="hidden sm:inline">ค้นหา</span>
            <span className="sm:hidden">🔍</span>
          </button>
        </form>
      </div>

      <div className="space-y-6">
        {loading && <p className="text-center text-gray-500 py-10">กำลังดึงข้อมูล...</p>}
        {!loading && bookings.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <span className="text-5xl block mb-4">🔍</span>
            <p className="text-gray-400 font-medium">ไม่พบข้อมูลการจองที่คุณค้นหา</p>
          </div>
        )}
        {!loading && bookings.map(b => (
          <div key={b._id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-start md:items-center group">
            <div className="flex items-center space-x-5">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl shadow-inner ${
                b.status === 'Completed' ? 'bg-green-50 text-green-500' :
                b.status === 'Cancelled' ? 'bg-red-50 text-red-500' :
                'bg-blue-50 text-blue-500'
              }`}>
                {b.status === 'Completed' ? '✅' : b.status === 'Cancelled' ? '❌' : '⏳'}
              </div>
              <div>
                <p className="font-black text-xl text-gray-800 mb-0.5 group-hover:text-blue-600 transition-colors">{b.serviceId?.name || 'บริการเดิม'}</p>
                <div className="flex flex-wrap items-center text-xs text-gray-400 gap-y-1">
                  <span className="bg-gray-100 px-2 py-0.5 rounded-md mr-2">คุณ {b.customerName}</span>
                  <span className="mr-3">📞 {b.phone}</span>
                  <span className="flex items-center">
                    <span className="mr-1">📅</span> {new Date(b.date).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4 w-full md:w-auto justify-between md:justify-end">
              <div className="text-right">
                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-1">สถานะ</p>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                  b.status === 'Completed' ? 'bg-green-100 text-green-700' :
                  b.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                  b.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {b.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
