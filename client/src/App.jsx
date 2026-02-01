import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BookingPage from './pages/BookingPage';
import History from './pages/History';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminServices from './pages/AdminServices';
import AdminBookings from './pages/AdminBookings';
import EditService from './pages/EditService';
import Profile from './pages/Profile';

// --- APP ROOT ---
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/booking/:id" element={<BookingPage />} />
              <Route path="/history" element={<History />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/admin/services" element={<AdminServices />} />
              <Route path="/admin/services/edit/:id" element={<EditService />} />
              <Route path="/admin/services/new" element={<EditService />} />
              <Route path="/admin/bookings" element={<AdminBookings />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

const Footer = () => (
  <footer className="bg-gray-800 text-white py-12 mt-20">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-xl font-bold mb-4">🧹 Cleaning Service</h3>
          <p className="text-gray-400 max-w-sm">
            บริการทำความสะอาดมืออาชีพ มั่นใจในคุณภาพและความสะอาด 
            เรามีทีมงานที่ผ่านการฝึกอบรมและตรวจสอบประวัติอย่างดีเยี่ยม
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-gray-200">เมนู</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/history" className="hover:text-white">History</Link></li>
            <li><Link to="/login" className="hover:text-white">Login</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-gray-200">ติดต่อเรา</h4>
          <p className="text-gray-400 text-sm">333  ต.ดอนคา<br />อ.อู่ทอง สุพรรณบุรี 72160</p>
          <p className="text-gray-400 text-sm mt-2">📞 02-123-4567</p>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-500 text-xs">
        &copy; 2026 Cleaning Service App. All rights reserved.
      </div>
    </div>
  </footer>
);

export default App;