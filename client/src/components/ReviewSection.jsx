import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../context/AuthContext';

const ReviewSection = ({ serviceId }) => {
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const { user } = useContext(AuthContext);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchReviews();
  }, [serviceId]);

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:5000/api/reviews/${serviceId}`);
      setReviews(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      Swal.fire({
        icon: 'info',
        title: 'Unauthorized',
        text: 'กรุณาเข้าสู่ระบบเพื่อรีวิว'
      });
      return;
    }
    try {
      await axios.post('http://127.0.0.1:5000/api/reviews', 
        { serviceId, rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComment('');
      setRating(5);
      Swal.fire({
        icon: 'success',
        title: 'ส่งรีวิวแล้ว!',
        text: 'ขอบคุณสำหรับรีวิวของคุณ',
        timer: 1500,
        showConfirmButton: false
      });
      fetchReviews();
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Review failed',
        text: 'ไม่สามารถส่งรีวิวได้ในขณะนี้'
      });
    }
  };

  return (
    <div className="mt-10 border-t pt-10">
      <h3 className="text-2xl font-bold mb-6">รีวิวจากลูกค้า</h3>
      
      {user && (
        <form onSubmit={handleSubmit} className="mb-10 bg-blue-50 p-6 rounded-xl">
          <h4 className="font-bold mb-4 text-blue-800">เขียนรีวิวของคุณ</h4>
          <div className="flex items-center mb-4">
            <span className="mr-4 text-sm font-medium">คะแนน:</span>
            {[1, 2, 3, 4, 5].map(num => (
              <button
                key={num}
                type="button"
                onClick={() => setRating(num)}
                className={`text-2xl mr-1 ${rating >= num ? 'text-yellow-400' : 'text-gray-300'}`}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            className="w-full border rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="แชร์ประสบการณ์การใช้บริการที่นี่..."
            rows="3"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          ></textarea>
          <button type="submit" className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition">
            ส่งรีวิว
          </button>
        </form>
      )}

      <div className="space-y-6">
        {reviews.length === 0 ? (
          <p className="text-gray-500 italic">ยังไม่มีรีวิวสำหรับบริการนี้</p>
        ) : (
          reviews.map(r => (
            <div key={r._id} className="bg-white p-6 rounded-xl border shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-bold text-gray-800">{r.userId?.fullname || r.userId?.username}</p>
                  <div className="text-yellow-400 text-xs">
                    {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                  </div>
                </div>
                <span className="text-[10px] text-gray-400">
                  {new Date(r.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-600 text-sm">{r.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
