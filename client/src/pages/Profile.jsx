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
      <div className="bg-white rounded-2xl shadow-sm border p-8 mb-8">
        <div className="flex items-center space-x-6">
          <div className="bg-blue-600 text-white w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold">
            {user.username[0].toUpperCase()}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{user.fullname || user.username}</h1>
            <p className="text-gray-500">@{user.username} • {user.role}</p>
            <p className="text-gray-600 mt-2">📞 {user.phone || 'ไม่ระบุเบอร์โทรศัพท์'}</p>
            <button 
              onClick={toggleAdmin}
              className="mt-4 text-[10px] bg-gray-100 text-gray-400 px-2 py-1 rounded hover:bg-gray-200 transition"
            >
              [Debug] Toggle Admin Role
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
