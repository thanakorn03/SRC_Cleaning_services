import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';

const RegisterPage = () => {
  const [form, setForm] = useState({ username: '', password: '', fullname: '', phone: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password || !form.fullname || !form.phone) {
      Swal.fire({
        icon: 'warning',
        title: 'Incomplete Information',
        text: 'กรุณากรอกข้อมูลให้ครบถ้วน'
      });
      return;
    }
    try {
      await axios.post('http://127.0.0.1:5000/api/register', form);
      Swal.fire({
        icon: 'success',
        title: 'Registration Successful!',
        text: 'You can now login to your account.',
        timer: 2000,
        showConfirmButton: false
      });
      navigate('/login');
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Registration Failed',
        text: err.response?.data?.error || 'Unknown error'
      });
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-md mt-10">
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-6 text-center">สมัครสมาชิก</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" placeholder="Username" className="w-full border p-2 rounded"
            onChange={e => setForm({...form, username: e.target.value})} 
          />
          <input 
            type="password" placeholder="Password" className="w-full border p-2 rounded"
            onChange={e => setForm({...form, password: e.target.value})} 
          />
          <input 
            type="text" placeholder="ชื่อ-นามสกุล" className="w-full border p-2 rounded"
            onChange={e => setForm({...form, fullname: e.target.value})} 
          />
          <input 
            type="text" placeholder="เบอร์โทรศัพท์" className="w-full border p-2 rounded"
            onChange={e => setForm({...form, phone: e.target.value})} 
          />
          <button type="submit" className="w-full bg-green-600 text-white p-2 rounded font-bold hover:bg-green-700">
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          มีบัญชีอยู่แล้ว? <Link to="/login" className="text-blue-600 hover:underline">เข้าสู่ระบบ</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
