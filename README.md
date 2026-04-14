# 🔧 AutoServe — Vehicle Maintenance & Service Management System

A full-stack web application for booking and managing vehicle services. Built with **Node.js**, **Express.js**, **MongoDB**, and **Tailwind CSS**.

---

## 📁 Project Structure

```
autoserve/
│
├── .env                          ← Environment variables (edit this first!)
├── .gitignore
├── package.json
├── server.js                     ← App entry point
│
├── public/                       ← Frontend HTML pages
│   ├── book-service.html         ← Customer: 7-step booking form
│   ├── tracking.html             ← Customer: track booking by ID
│   ├── customer-auth.html        ← Customer: login / register
│   ├── customer-dashboard.html   ← Customer: bookings, notifications, history
│   ├── mechanic-login.html       ← Mechanic: sign in
│   ├── mechanic-register.html    ← Mechanic: 4-step registration
│   ├── mechanic-dashboard.html   ← Mechanic: 9-section dashboard
│   ├── css/                      ← Optional global styles
│   ├── js/
│   │   └── utils.js              ← Shared JS utilities
│   ├── images/                   ← Static images
│   └── uploads/                  ← Uploaded files (auto-created)
│
├── src/
│   ├── models/
│   │   ├── Mechanic.js           ← Mechanic schema + bcrypt
│   │   ├── Booking.js            ← Booking schema + messages + workLog
│   │   ├── Customer.js           ← Customer schema + notifications
│   │   └── Vehicle.js            ← Vehicle schema
│   │
│   ├── controllers/
│   │   ├── mechanicController.js ← register, login, accept/reject, earnings
│   │   └── bookingController.js  ← create booking, auto-assign mechanic
│   │
│   ├── routes/
│   │   ├── mechanicRoutes.js     ← /api/mechanics/*
│   │   ├── bookingRoutes.js      ← /api/bookings/*
│   │   └── customerRoutes.js     ← /api/customers/*
│   │
│   ├── middleware/
│   │   └── auth.js               ← JWT generation + verification
│   │
│   └── utils/
│       └── notify.js             ← In-app + email notifications
│
└── logs/                         ← Server logs (auto-created)
```

---

## 🚀 Setup & Run

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Edit `.env` file:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/autoserve
JWT_SECRET=your_strong_secret_key_here
EMAIL_USER=your_gmail@gmail.com      # Optional — for email notifications
EMAIL_PASS=your_gmail_app_password   # Optional
APP_URL=http://localhost:3000
```

### 3. Start MongoDB
```bash
# Local MongoDB
mongod

# OR use MongoDB Atlas — paste your connection string in MONGO_URI
```

### 4. Run the Server
```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

### 5. Open in Browser
| URL | Page |
|-----|------|
| `http://localhost:3000/` | Customer booking form |
| `http://localhost:3000/track` | Track your booking |
| `http://localhost:3000/customer/login` | Customer login/register |
| `http://localhost:3000/customer/dashboard` | Customer dashboard |
| `http://localhost:3000/mechanic` | Mechanic login |
| `http://localhost:3000/mechanic/register` | Mechanic registration |
| `http://localhost:3000/mechanic/dashboard` | Mechanic dashboard |

---

## 🔗 API Endpoints

### Customers `/api/customers`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | No | Register new customer |
| POST | `/login` | No | Customer login |
| GET | `/me` | ✅ | Get own profile |
| PUT | `/profile` | ✅ | Update profile |
| GET | `/notifications` | ✅ | Get notifications |
| PATCH | `/notifications/:id/read` | ✅ | Mark notification read |
| GET | `/bookings` | ✅ | Get own bookings |

### Mechanics `/api/mechanics`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | No | Register mechanic (multipart) |
| POST | `/login` | No | Mechanic login |
| GET | `/profile` | ✅ | Get own profile |
| PUT | `/profile` | ✅ | Update profile |
| GET | `/dashboard` | ✅ | Stats + recent bookings |
| GET | `/bookings` | ✅ | Get assigned bookings |
| POST | `/bookings/:id/accept` | ✅ | Accept a booking |
| POST | `/bookings/:id/reject` | ✅ | Reject a booking |
| POST | `/bookings/:id/start` | ✅ | Start service |
| POST | `/bookings/:id/complete` | ✅ | Complete service |
| POST | `/bookings/:id/message` | ✅ | Send message to customer |
| GET | `/services` | ✅ | Get own services |
| POST | `/services` | ✅ | Add new service |
| PUT | `/services/:id` | ✅ | Update service |
| DELETE | `/services/:id` | ✅ | Delete service |
| PATCH | `/services/:id/toggle` | ✅ | Enable/disable service |
| GET | `/history` | ✅ | Service history (with filters) |
| GET | `/earnings` | ✅ | Earnings + chart data |

### Bookings `/api/bookings`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/` | No | Create booking (auto-assigns mechanic) |
| GET | `/` | No | Get all bookings |
| GET | `/:bookingId` | No | Get single booking by ID |

---

## 📊 Booking Status Flow

```
Customer submits form
       ↓
   [Pending]  ← Auto-assigned to mechanic
       ↓
   Mechanic Accepts
       ↓
  [Confirmed]
       ↓
   Mechanic Starts
       ↓
  [In Service]
       ↓
   Mechanic Completes
       ↓
  [Completed] ✅

  OR at any Pending/Confirmed stage:
  Mechanic Rejects → [Rejected] ❌
```

---

## 🔔 Notification System

When a mechanic **accepts**, **rejects**, **starts**, or **completes** a service:
1. **In-app notification** is pushed to `Customer.notifications[]` in MongoDB
2. **Email notification** is sent via nodemailer (if `EMAIL_USER` is configured in `.env`)

Customers see notifications in their dashboard under the 🔔 tab.

---

## 🛡️ Mechanic Permissions

| Action | Allowed |
|--------|---------|
| Accept booking | ✅ |
| Reject booking | ✅ |
| Start service | ✅ |
| Complete service | ✅ |
| Add/edit/delete own services | ✅ |
| View service history | ✅ |
| View earnings | ✅ |
| Send messages to customer | ✅ |
| Delete customer booking | ❌ |
| Modify customer details | ❌ |
| Change payment status manually | ❌ |

---

## 🧪 Testing with Sample Data

```bash
# Register a mechanic
curl -X POST http://localhost:3000/api/mechanics/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Rajesh Kumar","email":"rajesh@test.com","phone":"9876543210","password":"Test@1234","garageName":"Kumar Auto","garageAddress":"Shop 5, MG Road","city":"Mumbai","state":"Maharashtra","pincode":"400001","specialization":"Car Mechanic","experience":8,"workingDays":"Monday–Saturday","startTime":"9:00 AM","endTime":"6:00 PM","termsAccepted":true}'

# Create a booking
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"customerName":"Test User","email":"test@test.com","phone":"9876543210","vehicleType":"Car","vehicleBrand":"Maruti Suzuki","vehicleModel":"Swift","regNumber":"MH12AB1234","fuelType":"Petrol","serviceCategory":"Oil Change","specificService":"Engine Oil Change (Mineral)","servicePrice":699,"preferredDate":"2025-06-30","timeSlot":"9:00 AM – 11:00 AM","serviceLocation":"Service Center","paymentMethod":"Pay at Center","estimatedCost":825,"termsAccepted":true}'
```

---

## ⚙️ Email Setup (Optional)

To enable email notifications:

1. Enable **2-Step Verification** on your Gmail account
2. Generate an **App Password**: Google Account → Security → App Passwords
3. Add to `.env`:
   ```
   EMAIL_USER=your_gmail@gmail.com
   EMAIL_PASS=your_16_char_app_password
   ```

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| express | Web framework |
| mongoose | MongoDB ODM |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT authentication |
| multer | File uploads |
| nodemailer | Email notifications |
| dotenv | Environment variables |
| cors | Cross-origin requests |
| nodemon | Dev auto-restart |

---

## 🗄️ MongoDB Collections

| Collection | Description |
|-----------|-------------|
| `mechanics` | Mechanic profiles, services, stats |
| `bookings` | All service bookings with messages |
| `customers` | Customer accounts + notifications |
| `vehicles` | Customer vehicles |

---

*Built with ❤️ using Node.js + Express + MongoDB + Tailwind CSS*
