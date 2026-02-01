import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';

const EditService = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id || id === 'new';
  const [form, setForm] = useState({ name: '', description: '', price: '', imageUrl: '', category: 'General' });
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (id && id !== 'new') {
      axios.get(`http://127.0.0.1:5000/api/services/${id}`)
        .then(res => {
          setForm(res.data);
        })
        .catch(err => {
          console.error(err);
          if (err.response && err.response.status === 404) {
            Swal.fire({
              icon: 'error',
              title: 'Not Found',
              text: 'Service not found. It might have been deleted.'
            });
            navigate('/admin/services');
          } else {
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Failed to fetch service details'
            });
          }
        });
    }
  }, [id, isNew]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      if (isNew) {
        await axios.post('http://127.0.0.1:5000/api/services', form, config);
        Swal.fire({
          icon: 'success',
          title: 'Created!',
          text: 'Service has been created successfully.',
          timer: 1500,
          showConfirmButton: false
        });
      } else {
        await axios.put(`http://127.0.0.1:5000/api/services/${id}`, form, config);
        Swal.fire({
          icon: 'success',
          title: 'Updated!',
          text: 'Service has been updated successfully.',
          timer: 1500,
          showConfirmButton: false
        });
      }
      navigate('/admin/services');
    } catch (err) {
      alert('Save failed');
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-lg mt-10">
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-6 text-center">{isNew ? 'เพิ่มบริการใหม่' : 'แก้ไขบริการ'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700">ชื่อบริการ</label>
            <input 
              type="text" className="w-full border p-2 rounded mt-1"
              value={form.name}
              onChange={e => setForm({...form, name: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700">รายละเอียด</label>
            <textarea 
              className="w-full border p-2 rounded mt-1" rows="3"
              value={form.description}
              onChange={e => setForm({...form, description: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700">ราคา (THB)</label>
            <input 
              type="number" className="w-full border p-2 rounded mt-1"
              value={form.price}
              onChange={e => setForm({...form, price: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700">URL รูปภาพ</label>
            <input 
              type="text" className="w-full border p-2 rounded mt-1"
              value={form.imageUrl}
              onChange={e => setForm({...form, imageUrl: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700">หมวดหมู่</label>
            <select 
              className="w-full border p-2 rounded mt-1"
              value={form.category}
              onChange={e => setForm({...form, category: e.target.value})}
            >
              <option value="General">General</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Special">Special</option>
            </select>
          </div>
          <div className="flex space-x-4 pt-4">
            <button type="button" onClick={() => navigate('/admin/services')} className="w-1/2 bg-gray-200 text-gray-800 p-2 rounded font-bold hover:bg-gray-300">
              ยกเลิก
            </button>
            <button type="submit" className="w-1/2 bg-blue-600 text-white p-2 rounded font-bold hover:bg-blue-700">
              บันทึก
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditService;
