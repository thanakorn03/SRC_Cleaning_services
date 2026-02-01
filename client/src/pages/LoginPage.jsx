import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://127.0.0.1:5000/api/login', form);
      login(res.data);
      Swal.fire({
        icon: 'success',
        title: 'Login Success',
        text: `Welcome back, ${res.data.fullname || res.data.username}!`,
        timer: 2000,
        showConfirmButton: false
      });
      navigate('/');
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: err.response?.data?.error || 'Unknown error'
      });
    }
  };

  return (
    <div className="container mx-auto p-6 flex items-center justify-center min-h-[80vh]">
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 w-full max-w-md relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-gray-800 mb-2">ยินดีต้อนรับ</h2>
          <p className="text-gray-500">กรุณาเข้าสู่ระบบเพื่อใช้งาน</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Username</label>
            <input 
              type="text" placeholder="ระบุชื่อผู้ใช้งาน" className="w-full bg-gray-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={e => setForm({...form, username: e.target.value})} 
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Password</label>
            <input 
              type="password" placeholder="ระบุรหัสผ่าน" className="w-full bg-gray-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={e => setForm({...form, password: e.target.value})} 
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white p-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 hover:shadow-blue-200 active:scale-95">
            Login
          </button>
        </form>
        <div className="mt-10 pt-8 border-t border-gray-50 text-center">
          <p className="text-gray-500 font-medium">
            ยังไม่มีบัญชี? <Link to="/register" className="text-blue-600 font-black hover:underline ml-1">สมัครสมาชิกที่นี่</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
