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
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-gray-100">
      <div className="relative overflow-hidden h-48">
        <img 
          src={service.imageUrl} 
          alt={service.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 backdrop-blur-sm text-blue-600 text-[10px] font-bold px-2 py-1 rounded-full shadow-sm uppercase tracking-wider">
            {service.category}
          </span>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">{service.name}</h3>
        <p className="text-gray-500 text-xs line-clamp-2 mb-4 flex-grow">{service.description}</p>
        <div className="flex justify-between items-center pt-4 border-t border-gray-50">
          <div>
            <span className="text-xs text-gray-400 block mb-0.5">ราคาเริ่มต้น</span>
            <span className="text-blue-600 font-black text-lg">{service.price} THB</span>
          </div>
          <button 
            onClick={handleBookingClick}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-blue-700 transition shadow-md"
          >
            จองเลย
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
