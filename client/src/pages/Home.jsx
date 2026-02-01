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
      <div className="bg-blue-600 text-white py-16 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-72 h-72 bg-blue-400 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
            บริการทำความสะอาด<br className="hidden sm:block" />มืออาชีพ
          </h1>
          <p className="text-lg md:text-2xl opacity-90 mb-10 max-w-2xl mx-auto font-medium">
            เราดูแลบ้านของคุณ เหมือนเป็นบ้านของเราเอง สะอาด ปลอดภัย ไว้ใจได้ 100%
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={scrollToServices}
              className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              จองบริการตอนนี้
            </button>
            {!user && (
              <Link 
                to="/register"
                className="bg-blue-700/30 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-700/50 transition-all shadow-lg"
              >
                สมัครสมาชิก
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto p-4 py-12">
        {/* Why Choose Us */}
        <section className="mb-24 px-4 sm:px-0">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-4">ทำไมต้องเลือกเรา?</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-12">
            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-3">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl font-black mb-3 text-gray-800">ไว้วางใจได้</h3>
              <p className="text-gray-500 leading-relaxed">พนักงานของเราทุกคนผ่านการตรวจสอบประวัติอาชญากรรมและฝึกอบรมมาตรฐานสากล</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 -rotate-3">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-xl font-black mb-3 text-gray-800">สะอาดหมดจด</h3>
              <p className="text-gray-500 leading-relaxed">เราใช้เทคโนโลยีและผลิตภัณฑ์น้ำยาที่เป็นมิตรต่อสิ่งแวดล้อม และเด็กเล็ก</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center sm:col-span-2 md:col-span-1">
              <div className="bg-yellow-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-6">
                <span className="text-3xl">⏰</span>
              </div>
              <h3 className="text-xl font-black mb-3 text-gray-800">ตรงต่อเวลา</h3>
              <p className="text-gray-500 leading-relaxed">เราให้ความสำคัญกับเวลาของคุณ พร้อมให้บริการตามนัดหมายเป๊ะ 100%</p>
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
        <section className="mt-24 py-12 md:py-24 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16"></div>
          <h2 className="text-3xl md:text-4xl font-black text-center mb-16 text-gray-800">ขั้นตอนการให้บริการ</h2>
          <div className="flex flex-col lg:flex-row justify-center items-center px-6 md:px-12 gap-8 lg:gap-4">
            <div className="flex flex-col items-center max-w-xs bg-gray-50 p-8 rounded-3xl w-full">
              <div className="text-5xl font-black text-blue-200 mb-4">01</div>
              <h4 className="text-xl font-black mb-3 text-gray-800">เลือกบริการ</h4>
              <p className="text-center text-gray-500">เลือกบริการที่ตรงกับความต้องการและขนาดพื้นที่ของคุณ</p>
            </div>
            <div className="hidden lg:block w-12 h-0.5 bg-blue-100"></div>
            <div className="flex flex-col items-center max-w-xs bg-gray-50 p-8 rounded-3xl w-full">
              <div className="text-5xl font-black text-blue-200 mb-4">02</div>
              <h4 className="text-xl font-black mb-3 text-gray-800">นัดหมายวันเวลา</h4>
              <p className="text-center text-gray-500">เลือกวันที่และเวลาที่คุณสะดวก พนักงานพร้อมสแตนด์บาย</p>
            </div>
            <div className="hidden lg:block w-12 h-0.5 bg-blue-100"></div>
            <div className="flex flex-col items-center max-w-xs bg-gray-50 p-8 rounded-3xl w-full">
              <div className="text-5xl font-black text-blue-200 mb-4">03</div>
              <h4 className="text-xl font-black mb-3 text-gray-800">รับบริการ</h4>
              <p className="text-center text-gray-500">ทีมงานมืออาชีพเข้าให้บริการ พร้อมอุปกรณ์ครบครัน</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
