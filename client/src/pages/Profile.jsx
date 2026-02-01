import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user, login } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchUserBookings();
    }
  }, [user]);

  const toggleAdmin = () => {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    const updatedUser = { ...user, role: newRole };
    login(updatedUser);
    Swal.fire({
      icon: 'info',
      title: 'Role Changed',
      text: `Your role is now: ${newRole}`,
      toast: true,
      position: 'top-end',
      timer: 3000,
      showConfirmButton: false
    });
  };

  const fetchUserBookings = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://127.0.0.1:5000/api/bookings`, {
        params: { userId: user.id }
      });
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="text-center p-10 text-gray-500">กรุณาเข้าสู่ระบบ</div>;

  return (
    <div className="container mx-auto p-4 py-10 max-w-4xl">
      <div className="bg-white rounded-3xl shadow-sm border p-6 md:p-10 mb-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-full -mr-20 -mt-20"></div>
        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-6 sm:space-y-0 sm:space-x-8 relative z-10">
          <div className="bg-gradient-to-br from-blue-600 to-blue-400 text-white w-24 h-24 md:w-32 md:h-32 rounded-3xl flex items-center justify-center text-4xl md:text-5xl font-black shadow-xl rotate-3">
            {user.username[0].toUpperCase()}
          </div>
          <div className="text-center sm:text-left">
            <h1 className="text-3xl md:text-4xl font-black text-gray-800 mb-1">{user.fullname || user.username}</h1>
            <p className="text-blue-600 font-bold mb-3">@{user.username} <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded-full ml-2 uppercase tracking-widest">{user.role}</span></p>
            <div className="space-y-1">
              <p className="text-gray-500 flex items-center justify-center sm:justify-start">
                <span className="mr-2">📞</span> {user.phone || 'ไม่ระบุเบอร์โทรศัพท์'}
              </p>
            </div>
            <button 
              onClick={toggleAdmin}
              className="mt-6 text-[10px] bg-gray-50 text-gray-400 px-4 py-2 rounded-xl border border-gray-100 hover:bg-white hover:shadow-sm transition-all"
            >
              🛠️ [Debug] Toggle Admin Role
            </button>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6 text-gray-800">ประวัติการจองของฉัน</h2>
      
      {loading ? (
        <p className="text-center py-10">กำลังโหลด...</p>
      ) : bookings.length === 0 ? (
        <div className="bg-white rounded-xl border p-10 text-center text-gray-500">
          คุณยังไม่มีประวัติการจองในขณะนี้
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {bookings.map(b => (
            <div key={b._id} className="bg-white p-6 rounded-xl border shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <h4 className="font-bold text-lg text-blue-600">{b.serviceId?.name || 'บริการเดิม'}</h4>
                <p className="text-sm text-gray-500 mb-1">📅 {new Date(b.date).toLocaleDateString()}</p>
                <div className="flex items-center space-x-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                    b.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    b.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {b.status}
                  </span>
                </div>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <p className="font-bold text-gray-800">{b.serviceId?.price || 0} THB</p>
                {b.status === 'Completed' && (
                  <button className="text-blue-600 text-xs hover:underline mt-2">เขียนรีวิว</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;
