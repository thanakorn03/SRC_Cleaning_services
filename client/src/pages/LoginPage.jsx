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
    <div className="container mx-auto p-4 max-w-md mt-10">
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-6 text-center">เข้าสู่ระบบ</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" placeholder="Username" className="w-full border p-2 rounded"
            onChange={e => setForm({...form, username: e.target.value})} 
          />
          <input 
            type="password" placeholder="Password" className="w-full border p-2 rounded"
            onChange={e => setForm({...form, password: e.target.value})} 
          />
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded font-bold hover:bg-blue-700">
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          ยังไม่มีบัญชี? <Link to="/register" className="text-blue-600 hover:underline">สมัครสมาชิก</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
