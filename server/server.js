require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Service = require('./models/Service');
const Booking = require('./models/Booking');
const User = require('./models/User');
const Review = require('./models/Review');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();
app.use(express.json());
app.use(cors());

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Connect Database
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB Connected');
    // Seed initial data if empty
    const count = await Service.countDocuments();
    if (count === 0) {
      await Service.insertMany([
        { 
          name: 'บริการทำความสะอาดบ้านรายวัน', 
          description: 'กวาด ถู ปัดฝุ่น ทำความสะอาดห้องน้ำประจำวัน', 
          price: 500, 
          imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6954?auto=format&fit=crop&q=80&w=400',
          category: 'Residential'
        },
        { 
          name: 'บริการทำความสะอาดใหญ่ (Deep Cleaning)', 
          description: 'ทำความสะอาดทุกซอกทุกมุม ขจัดคราบฝังลึก เหมาะสำหรับย้ายเข้า-ออก', 
          price: 1800, 
          imageUrl: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=400',
          category: 'Residential'
        },
        { 
          name: 'บริการซักอบรีด', 
          description: 'ซัก อบ และรีดผ้าอย่างประณีต พร้อมส่งคืนถึงที่', 
          price: 350, 
          imageUrl: 'https://images.unsplash.com/photo-1545173153-5dd9215c6f9d?auto=format&fit=crop&q=80&w=400',
          category: 'Special'
        },
        { 
          name: 'ทำความสะอาดสำนักงาน', 
          description: 'บริการทำความสะอาดออฟฟิศ พื้นที่ส่วนกลาง และโต๊ะทำงาน', 
          price: 2500, 
          imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400',
          category: 'Commercial'
        }
      ]);
      console.log('Initial services seeded');
    }
  })
  .catch(err => console.log(err));

// --- API ROUTES ---

// 0. Auth Routes
app.post('/api/register', async (req, res) => {
  try {
    const { username, password, fullname, phone } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Please provide both username and password' });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const user = new User({ username, password, fullname, phone });
    await user.save();
    res.status(201).json({ message: 'User registered' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ 
      token, 
      id: user._id,
      username: user.username, 
      role: user.role,
      fullname: user.fullname,
      phone: user.phone
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 1. Get All Services
app.get('/api/services', async (req, res) => {
  const services = await Service.find();
  res.json(services);
});

// 1.1 Get Single Service
app.get('/api/services/:id', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ error: 'Service not found' });
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Add Service (For seeding data)
app.post('/api/services', authMiddleware, async (req, res) => {
  const newService = new Service(req.body);
  await newService.save();
  res.json(newService);
});

// 2.1 Update Service
app.put('/api/services/:id', authMiddleware, async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2.2 Delete Service
app.delete('/api/services/:id', authMiddleware, async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: 'Service deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Create Booking
app.post('/api/bookings', authMiddleware, async (req, res) => {
  try {
    const { customerName, phone, date, serviceId } = req.body;
    if (!customerName || !phone || !date || !serviceId) {
      return res.status(400).json({ error: 'Please fill all fields' });
    }
    const booking = new Booking({ 
      customerName, 
      phone, 
      date, 
      serviceId, 
      userId: req.user.id // Link to logged in user
    });
    await booking.save();
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Get Booking History
app.get('/api/bookings', async (req, res) => {
  try {
    const { search, userId } = req.query;
    let query = {};
    
    if (userId) query.userId = userId;
    if (search) {
      query.$and = [
        query.$and || {},
        {
          $or: [
            { customerName: { $regex: search, $options: 'i' } },
            { phone: { $regex: search, $options: 'i' } }
          ]
        }
      ];
    }
    
    const bookings = await Booking.find(query).populate('serviceId').sort({ date: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4.1 Update Booking Status (Admin)
app.patch('/api/bookings/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Reviews API
app.get('/api/reviews/:serviceId', async (req, res) => {
  try {
    const reviews = await Review.find({ serviceId: req.params.serviceId }).populate('userId', 'username fullname');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/reviews', authMiddleware, async (req, res) => {
  try {
    const { serviceId, rating, comment } = req.body;
    const review = new Review({
      userId: req.user.id,
      serviceId,
      rating,
      comment
    });
    await review.save();
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '127.0.0.1', () => console.log(`Server running on http://127.0.0.1:${PORT}`));