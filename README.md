# 🏔️ Tourism & Adventure Platform — Final Project

**Role:** Full-Stack Developer
**Duration:** 8 weeks (Jan 27 – Mar 22, 2026)
**Batch:** Feb_Batch-8_2026 | **Mentor:** Kabilan S

A responsive web platform that connects tourists with travel agencies, featuring guided tours, package bookings, reviews, payments, and admin management.

---

## 📋 Project Overview

This project serves as a complete tourism and adventure booking system, built with a modern **MERN** stack and designed to provide seamless user and admin experiences.

---

## 🚀 Key Features

### 👥 For Tourists
- **Search and filter** guided tours by location, theme, and dates
- **View** detailed tour packages with images, itinerary, and pricing
- **Book** tours online and track booking status
- **Review & rate** tours and packages
- **Secure payments** integration (Razorpay)
- **User dashboard** showing bookings and profile management

### 🛠️ For Travel Agencies
- Create and manage **tour packages**
- Upload tour images and descriptions
- Update package details and pricing
- View booking requests and confirm them

### 📋 For Administrators
- **Dashboard** overview of all bookings, users, and agencies
- **Manage tours** (CRUD operations)
- **Manage users** and their roles
- **Approve/reject** agency registrations
- **Monitor** overall platform health and analytics

---

## 🛠️ Tech Stack

### Frontend
- **Angular 18** (built with Angular CLI)
- **RxJS** for reactive programming
- **Material Design** for UI components
- **HTTP Client** for API communication

### Backend
- **Node.js** (LTS version)
- **Express.js** for routing and middleware
- **Mongoose** for MongoDB ODM
- **JWT (JSON Web Tokens)** for authentication
- **Bcrypt.js** for password hashing
- **Razorpay SDK** for payment processing
- **Dotenv** for environment variable management
- **Cors** for cross-origin resource sharing

### Database
- **MongoDB** (Atlas Cloud + Local)

### Other
- **REST APIs** for client-server communication
- **Responsive UI** for mobile, tablet, and desktop

---

## 📂 Project Structure

```
tourism-project/
├── client/              # Angular frontend application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── services/
│   │   │   ├── models/
│   │   │   ├── guard/
│   │   │   ├── pipes/
│   │   │   └── routes/
│   │   ├── assets/
│   │   └── environments/
│   ├── angular.json
│   └── package.json
│
├── server/              # Node.js + Express backend
│   ├── config/
│   │   ├── db.js           # MongoDB connection
│   │   └── auth.js         # JWT configuration
│   ├── routes/
│   │   ├── user-routes.js
│   │   ├── auth-routes.js
│   │   ├── tour-routes.js
│   │   ├── review-routes.js
│   │   ├── agency-routes.js
│   │   └── booking-routes.js
│   ├── controllers/
│   │   ├── user-controller.js
│   │   ├── auth-controller.js
│   │   ├── tour-controller.js
│   │   ├── review-controller.js
│   │   ├── agency-controller.js
│   │   └── booking-controller.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Tour.js
│   │   ├── Review.js
│   │   ├── Agency.js
│   │   └── Booking.js
│   ├── server.js         # Express entry point
│   └── package.json
│
├── .env
├── README.md
└── package.json
```

---

## ⚙️ Installation & Setup

### Prerequisites
- **Node.js** (v20 or higher)
- **npm** (v10 or higher)
- **MongoDB** (local or Atlas)

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Tourism-Information-and-Online-Booking-Management-System_Feb_Batch-8_2026
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the `server/` directory:
   ```env
   PORT=5001
   MONGODB_URI=mongodb+srv://gowtham:Gowtham@123@cluster0.cjv1gpa.mongodb.net/?appName=Cluster0
   JWT_SECRET=your-jwt-secret
   JWT_LIFETIME=24h
   RAZORPAY_KEY_ID=rzp_test_...
   RAZORPAY_KEY_SECRET=...
   ```

4. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   ```

5. **Run the application**

   Start backend:
   ```bash
   cd server
   npm start
   ```

   Start frontend:
   ```bash
   cd client
   ng serve --open
   ```

   Access the app at **http://localhost:4200**

---

## 📋 Key Features in Detail

### User Authentication
- **Role-based authentication** for tourists, agencies, and admins
- **Secure login** with JWT tokens and bcrypt password hashing
- **Protected routes** using Angular route guards
- **Refresh tokens** for maintaining user sessions

### Tour Management
- **Admin-only tour creation** with rich text descriptions
- **Image uploads** for tour packages
- **Public viewing** of tour packages
- **Search and category filters** for easy navigation

### Booking System
- **Real-time booking status** updates (pending → confirmed → cancelled)
- **Secure payment integration** using Razorpay
- **Booking history** for users
- **Email notifications** on booking changes (manual)

### Reviews & Ratings
- Users can **rate and review** tours after booking
- **Average ratings** displayed on tour packages
- **Review moderation** for admins

### Agency Management
- Agencies can **register and create packages**
- **Admin approval** for new agencies
- **Package management** dashboard for agencies

---

## 📂 File Descriptions

### Frontend (client/)
- `app/components/`: Reusable UI components
- `app/pages/`: Page-level components (Home, AdminDashboard, etc.)
- `app/services/`: API services and business logic
- `app/models/`: Data interfaces and models
- `app/guard/`: Route guard implementations
- `app/routes/`: Route configurations
- `environments/`: Environment-specific configurations

### Backend (server/)
- `config/`: Database and auth configuration
- `routes/`: API route definitions
- `controllers/`: Request handlers and business logic
- `middleware/`: Auth middleware and error handlers
- `models/`: Mongoose schemas

---

## 📊 API Endpoints Summary

### Auth Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Agency Routes
- `POST /api/agencies` - Register new agency
- `GET /api/agencies` - Get all agencies
- `GET /api/agencies/me` - Get current agency

### Tour Routes
- `POST /api/tours` - Create tour