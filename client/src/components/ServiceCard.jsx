import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ServiceCard = ({ service }) => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const handleBookingClick = () => {
    if (!user) {
      alert('กรุณาเข้าสู่ระบบก่อนทำการจอง');
      navigate('/login');
    } else {
      navigate(`/booking/${service._id}`);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden hover:shadow-2xl transition-all duration-500 group flex flex-col h-full border border-gray-100 relative">
      <div className="relative overflow-hidden h-56 sm:h-48 md:h-56">
        <img 
          src={service.imageUrl} 
          alt={service.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-blue-600 text-[10px] font-black px-3 py-1.5 rounded-full shadow-lg uppercase tracking-widest border border-white/50">
            {service.category}
          </span>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-black text-gray-800 mb-3 group-hover:text-blue-600 transition-colors leading-tight">{service.name}</h3>
        <p className="text-gray-500 text-sm line-clamp-3 mb-6 flex-grow leading-relaxed">{service.description}</p>
        <div className="flex flex-row sm:flex-col lg:flex-row justify-between items-center sm:items-start lg:items-center pt-5 border-t border-gray-50 gap-4">
          <div>
            <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-1">ราคาเริ่มต้น</span>
            <span className="text-blue-600 font-black text-2xl">{service.price} <small className="text-xs font-bold">THB</small></span>
          </div>
          <button 
            onClick={handleBookingClick}
            className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200 active:scale-95 flex-shrink-0"
          >
            จองเลย
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
