require('dotenv').config();
const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const path     = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// ─── API Routes ───────────────────────────────────────────────
app.use('/api/mechanics', require('./src/routes/mechanicRoutes'));
app.use('/api/bookings',  require('./src/routes/bookingRoutes'));
app.use('/api/customers', require('./src/routes/customerRoutes'));
app.use('/api/admin',     require('./src/routes/adminRoutes'));

// ─── Page Routes ──────────────────────────────────────────────
const p = f => (req,res) => res.sendFile(path.join(__dirname,'public',f));

app.get('/',                    p('index.html'));
app.get('/book-service',        p('book-service.html'));
app.get('/track',               p('tracking.html'));
app.get('/customer/login',      p('customer-auth.html'));
app.get('/customer/register',   p('customer-auth.html'));
app.get('/customer/dashboard',  p('customer-dashboard.html'));
app.get('/mechanic',            p('mechanic-login.html'));
app.get('/mechanic/login',      p('mechanic-login.html'));
app.get('/mechanic/register',   p('mechanic-register.html'));
app.get('/mechanic/dashboard',  p('mechanic-dashboard.html'));
app.get('/admin/login',         p('admin-login.html'));
app.get('/admin/dashboard',     p('admin-dashboard.html'));

// ─── 404 & Error ─────────────────────────────────────────────
app.use((req,res) => res.status(404).json({ success:false, message:'Route not found' }));
app.use((err,req,res,next) => { console.error(err.stack); res.status(500).json({ success:false, message:'Server error' }); });

// ─── Connect & Start ──────────────────────────────────────────
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/autoserve')
  .then(() => {
    console.log('✅  MongoDB connected');
    app.listen(PORT, () => {
      console.log(`\n🔧  AutoServe → http://localhost:${PORT}`);
      console.log(`   /               → Home (index)`);
      console.log(`   /book-service   → Customer booking form`);
      console.log(`   /customer/login → Customer login`);
      console.log(`   /mechanic       → Mechanic login`);
      console.log(`   /admin/login    → Admin login`);
      console.log(`   Default admin:  admin@autoserve.com / Admin@1234\n`);
    });
  })
  .catch(err => { console.error('❌  DB Error:', err.message); process.exit(1); });
