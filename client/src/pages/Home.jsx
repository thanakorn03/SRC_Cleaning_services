import React, { useState, useEffect, useContext, useRef } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import ServiceCard from '../components/ServiceCard';

const API_URL = 'http://127.0.0.1:5000/api';

const Home = () => {
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState('All');
  const { user } = useContext(AuthContext);
  const servicesRef = useRef(null);

  const scrollToServices = () => {
    servicesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    axios.get(`${API_URL}/services`)
      .then(res => setServices(res.data))
      .catch(err => console.error(err));
  }, []);

  const categories = ['All', 'Residential', 'Commercial', 'Special'];
  const filteredServices = category === 'All' 
    ? services 
    : services.filter(s => s.category === category);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">บริการทำความสะอาดมืออาชีพ</h1>
          <p className="text-xl opacity-90 mb-8">เราดูแลบ้านของคุณ เหมือนเป็นบ้านของเราเอง</p>
          <button 
            onClick={scrollToServices}
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-lg"
          >
            จองบริการตอนนี้
          </button>
        </div>
      </div>

      <div className="container mx-auto p-4 py-12">
        {/* Why Choose Us */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">ทำไมต้องเลือกเรา?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="text-xl font-bold mb-2">ไว้วางใจได้</h3>
              <p className="text-gray-600">พนักงานของเราผ่านการตรวจสอบประวัติและฝึกอบรมอย่างเข้มงวด</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-bold mb-2">สะอาดหมดจด</h3>
              <p className="text-gray-600">ใช้เทคโนโลยีและผลิตภัณฑ์ทำความสะอาดคุณภาพสูง</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="text-xl font-bold mb-2">ตรงต่อเวลา</h3>
              <p className="text-gray-600">เราให้ความสำคัญกับเวลาของคุณ พร้อมให้บริการตามนัดหมาย</p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <h2 ref={servicesRef} className="text-3xl font-bold mb-8 text-center text-gray-800">บริการของเรา</h2>
        
        {/* Category Filter */}
        <div className="flex justify-center space-x-2 mb-10 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                category === cat 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-white text-gray-600 hover:bg-gray-100 border'
              }`}
            >
              {cat === 'All' ? 'ทั้งหมด' : cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredServices.map(s => <ServiceCard key={s._id} service={s} />)}
          
          {/* Admin Add Shortcut */}
          {user && user.role === 'admin' && (
            <Link 
              to="/admin/services/new" 
              className="border-4 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-10 hover:border-blue-400 hover:bg-blue-50 transition-all group min-h-[300px]"
            >
              <div className="bg-gray-100 text-gray-400 w-16 h-16 rounded-full flex items-center justify-center text-4xl group-hover:bg-blue-600 group-hover:text-white transition-colors mb-4">
                +
              </div>
              <p className="font-bold text-gray-400 group-hover:text-blue-600">เพิ่มบริการใหม่</p>
            </Link>
          )}
        </div>

        {/* Process Section */}
        <section className="mt-24 py-16 bg-white rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">ขั้นตอนการให้บริการ</h2>
          <div className="flex flex-col md:flex-row justify-between items-center px-8 md:px-20 space-y-12 md:space-y-0">
            <div className="flex flex-col items-center max-w-xs">
              <div className="text-4xl font-black text-blue-100 mb-2">01</div>
              <h4 className="text-lg font-bold mb-2">เลือกบริการ</h4>
              <p className="text-center text-gray-500 text-sm">เลือกบริการที่ตรงกับความต้องการของคุณ</p>
            </div>
            <div className="hidden md:block w-20 h-0.5 bg-gray-100"></div>
            <div className="flex flex-col items-center max-w-xs">
              <div className="text-4xl font-black text-blue-100 mb-2">02</div>
              <h4 className="text-lg font-bold mb-2">นัดหมายวันเวลา</h4>
              <p className="text-center text-gray-500 text-sm">จองวันที่และเวลาที่คุณสะดวกผ่านระบบ</p>
            </div>
            <div className="hidden md:block w-20 h-0.5 bg-gray-100"></div>
            <div className="flex flex-col items-center max-w-xs">
              <div className="text-4xl font-black text-blue-100 mb-2">03</div>
              <h4 className="text-lg font-bold mb-2">รับบริการ</h4>
              <p className="text-center text-gray-500 text-sm">ทีมงานเข้าให้บริการด้วยคุณภาพและความใส่ใจ</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
