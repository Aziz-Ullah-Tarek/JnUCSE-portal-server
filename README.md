# JnUCSE Portal - Backend

Backend API for JnUCSE Portal Department Management System built with Node.js, Express, and MongoDB.

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Environment Variables
Create a `.env` file in the root directory (already created):
- MongoDB URI is configured
- Update JWT_SECRET for production

### Run Development Server
```bash
npm run dev
```

### Run Production Server
```bash
npm start
```

## 📁 Project Structure
```
Backend/
├── config/
│   └── database.js       # MongoDB connection
├── models/
│   ├── User.js          # User model (Admin, Moderator, Student)
│   ├── Notice.js        # Notice board model
│   ├── Classroom.js     # Classroom & Booking models
│   ├── Memory.js        # Department memories/gallery
│   └── Contact.js       # Contact form model
├── routes/              # API routes (to be added)
├── controllers/         # Route controllers (to be added)
├── middleware/          # Custom middleware (to be added)
├── .env                 # Environment variables
├── .env.example         # Environment template
└── index.js            # Main server file
```

## 🔐 User Roles
- **Admin**: Full system access
- **Moderator**: Teachers/Faculty (content management)
- **Student**: View and interact

## 📦 Dependencies
- express - Web framework
- mongoose - MongoDB ODM
- cors - CORS middleware
- dotenv - Environment variables
- bcryptjs - Password hashing (to be installed)
- jsonwebtoken - JWT authentication (to be installed)
- nodemon - Development auto-reload

## 🌐 API Base URL
Development: http://localhost:5000
