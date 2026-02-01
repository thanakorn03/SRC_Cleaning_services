import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../context/AuthContext';
import ReviewSection from '../components/ReviewSection';

const API_URL = 'http://127.0.0.1:5000/api';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [service, setService] = useState(null);
  const [form, setForm] = useState({ 
    customerName: user?.fullname || '', 
    phone: user?.phone || '', 
    date: '', 
    serviceId: id 
  });

  useEffect(() => {
    // Fetch service details
    axios.get(`${API_URL}/services`).then(res => {
      const found = res.data.find(s => s._id === id);
      if (found) setService(found);
    });

    if (user) {
      setForm(prev => ({
        ...prev,
        customerName: user.fullname || '',
        phone: user.phone || ''
      }));
    }
  }, [user, id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customerName || !form.phone || !form.date) {
      Swal.fire({
        icon: 'warning',
        title: 'ข้อมูลไม่ครบ',
        text: 'กรุณากรอกข้อมูลให้ครบถ้วน'
      });
      return;
    }
    const token = localStorage.getItem('token');
    try {
      await axios.post(`${API_URL}/bookings`, form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      Swal.fire({
        icon: 'success',
        title: 'จองสำเร็จ!',
        text: 'เราได้รับข้อมูลการจองของคุณแล้ว',
        timer: 2000,
        showConfirmButton: false
      });
      navigate('/history');
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'เกิดข้อผิดพลาด',
        text: error.response?.data?.error || 'Unknown error'
      });
      if (error.response?.status === 401) navigate('/login');
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Service Info */}
        {service && (
          <div>
            <img src={service.imageUrl} alt={service.name} className="w-full h-64 object-cover rounded-2xl shadow-lg mb-6" />
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{service.name}</h1>
            <p className="text-blue-600 font-bold text-xl mb-4">{service.price} THB</p>
            <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
            
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <h4 className="font-bold text-blue-800 mb-2">✨ สิ่งที่จะได้รับ</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• อุปกรณ์ทำความสะอาดครบครัน</li>
                <li>• รับประกันความพึงพอใจ 100%</li>
                <li>• พนักงานผ่านการตรวจสอบประวัติ</li>
              </ul>
            </div>
          </div>
        )}

        {/* Booking Form */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border h-fit">
          <h2 className="text-2xl font-bold mb-6">ฟอร์มจองบริการ</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ-นามสกุล</label>
              <input 
                type="text" placeholder="ชื่อ-นามสกุล" className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={form.customerName}
                onChange={e => setForm({...form, customerName: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">เบอร์โทรศัพท์</label>
              <input 
                type="text" placeholder="เบอร์โทรศัพท์" className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={form.phone}
                onChange={e => setForm({...form, phone: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">วันที่ต้องการรับบริการ</label>
              <input 
                type="date" className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                onChange={e => setForm({...form, date: e.target.value})} 
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition mt-6 shadow-md">
              ยืนยันการจอง
            </button>
          </form>
        </div>
      </div>

      {/* Reviews Section */}
      <ReviewSection serviceId={id} />
    </div>
  );
};

export default BookingPage;
