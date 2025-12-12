# TenantHub – Full-Stack MERN SaaS Platform

A comprehensive, production-ready apartment management platform built with the MERN stack (MongoDB, Express, React, Node.js). TenantHub features dual portals for tenants and administrators, real-time synchronization, advanced analytics, and a premium user experience.

---

## 🌟 Key Features

### **Dual Portal Architecture**
- **Tenant Portal**: Complete self-service platform for residents
- **Admin Portal**: Comprehensive management dashboard for property administrators
- **Role-Based Access Control (RBAC)**: Secure authentication with tenant/admin roles
- **Seamless Navigation**: Role-specific routing and protected routes

### **Authentication & Authorization**
- JWT-based secure authentication
- Role-based middleware (`adminOnly`, `tenantOnly`)
- User registration with role selection (tenant/admin)
- Persistent sessions with token storage
- Profile management with avatar support

### **Real-Time Synchronization** ⚡
- **Socket.IO Integration**: Instant updates across all connected clients
- Live complaint status updates
- Real-time notifications
- Activity feed synchronization
- Cross-portal data consistency (changes in admin portal instantly reflect in tenant portal)

### **Notification Center** 🔔
- Bell icon with unread count badge
- Dropdown notification panel
- Real-time notification delivery
- Mark as read/unread functionality
- Notification types: complaint updates, system alerts, announcements
- Auto-refresh on new notifications

### **Activity Feed** 📊
- Chronological system event tracking
- User activity monitoring
- Complaint lifecycle events
- Notice creation/updates
- User management actions
- Filterable and searchable activity log

### **Analytics Dashboard** 📈
- **Overview Statistics**: Total users, complaints, notices, active tenants
- **Complaint Analytics**: 
  - Status distribution (pie chart)
  - Priority breakdown
  - Resolution trends over time
- **User Analytics**: Active vs inactive users
- **Trend Analysis**: Time-series data visualization
- Interactive charts using Chart.js

---

## 👤 Tenant Portal Features

### **Dashboard**
- Welcome message with user details
- Quick access cards (Notices, Complaints, Rent)
- Complaint status analytics (pie/doughnut charts)
- Rent payment overview
- Responsive grid layout

### **Complaints Management**
- Submit new complaints with title, description, and priority
- View all personal complaints
- Filter by status (Pending, In Progress, Resolved, Closed)
- Track complaint progress with timeline visualization
- Add notes/comments to complaints
- Real-time status updates
- Detailed complaint modal view

### **Notices**
- View community announcements
- Categorized notices (General, Maintenance, Event, Emergency)
- "See Details" modal for full content
- Timestamp and author information
- Responsive card layout

### **Rent Management**
- View payment history
- Payment status tracking (Paid, Pending, Overdue)
- Detailed payment records
- Due date tracking
- Status badges with color coding

### **Maintenance Booking** (Frontend Demo)
- Weekly calendar view for services
- Service categories: Pest Control, Plumbing, Electrical
- Instant slot booking
- Visual availability indicators

### **Profile Management**
- Edit personal information
- Update apartment details
- Phone number management
- Avatar customization
- Profile persistence

---

## 🔧 Admin Portal Features

### **Admin Dashboard**
- System-wide statistics overview
- Quick action buttons
- Recent activity summary
- User count metrics
- Complaint status overview

### **User Management**
- View all registered users
- User role management (tenant/admin)
- Activate/deactivate user accounts
- User details with apartment info
- Search and filter capabilities
- User activity tracking

### **Complaint Management**
- View all complaints across all tenants
- Update complaint status
- Assign priority levels
- Add internal notes
- Filter by status, priority, or tenant
- Bulk actions support
- Detailed complaint view with full history

### **Notice Management**
- Create new community notices
- Edit existing notices
- Delete notices
- Category assignment
- Rich text content support
- Publish/unpublish functionality

### **Analytics Dashboard**
- Comprehensive system metrics
- Visual data representations
- Complaint trends analysis
- User engagement statistics
- Export capabilities (future enhancement)

### **Admin Profile**
- Personal information management
- Role display
- Account settings

---

## 🎨 Design & UX

### **Premium Aesthetics**
- Modern, clean interface design
- Consistent color palette
- Professional typography
- Smooth transitions and animations
- Glassmorphism effects
- Responsive layouts for all screen sizes

### **Dark Mode** 🌙
- Full application dark mode support
- Toggle in navbar
- Persistent theme preference
- Optimized color schemes for both modes
- Smooth theme transitions

### **Interactive Components**
- Status badges with color coding
- Timeline visualizations
- Modal dialogs for detailed views
- Toast notifications for user feedback
- Loading states and skeletons
- Hover effects and micro-interactions

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: React 18 with Vite
- **Routing**: React Router v6
- **Charts**: Chart.js with react-chartjs-2
- **Styling**: Custom CSS with CSS variables
- **HTTP Client**: Axios with interceptors
- **Real-time**: Socket.IO Client
- **Icons**: React Icons

### **Backend**
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Real-time**: Socket.IO Server
- **Security**: bcryptjs for password hashing
- **Environment**: dotenv for configuration

### **DevOps & Deployment**
- **Frontend Hosting**: Vercel
- **Backend Hosting**: Render/Railway (configurable)
- **Database**: MongoDB Atlas
- **CORS**: Configured for production and development
- **Environment Variables**: Secure configuration management

---

## 📁 Project Structure

```
tenantHub/
├── backend/
│   ├── models/
│   │   ├── User.js              # User model with role-based fields
│   │   ├── Complaint.js         # Complaint tracking
│   │   ├── Notice.js            # Community notices
│   │   ├── Rent.js              # Rent payment records
│   │   ├── Notification.js      # Notification system
│   │   ├── Activity.js          # Activity logging
│   │   └── Booking.js           # Maintenance bookings
│   ├── routes/
│   │   ├── auth.js              # Authentication endpoints
│   │   ├── admin.js             # Admin-specific routes
│   │   ├── complaints.js        # Complaint management
│   │   ├── complaintNotes.js    # Complaint notes/comments
│   │   ├── notices.js           # Notice management
│   │   ├── rent.js              # Rent records
│   │   ├── notifications.js     # Notification API
│   │   ├── activity.js          # Activity feed
│   │   ├── analytics.js         # Analytics data
│   │   └── bookings.js          # Booking system
│   ├── middleware/
│   │   └── roleAuth.js          # RBAC middleware
│   ├── index.js                 # Server entry point with Socket.IO
│   ├── .env                     # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx        # Authentication page
│   │   │   ├── Register.jsx     # User registration
│   │   │   ├── Dashboard.jsx    # Tenant dashboard
│   │   │   ├── Complaints.jsx   # Tenant complaints
│   │   │   ├── Notices.jsx      # Tenant notices view
│   │   │   ├── Rent.jsx         # Rent management
│   │   │   ├── Profile.jsx      # User profile
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.jsx
│   │   │       ├── UserManagement.jsx
│   │   │       ├── AdminComplaints.jsx
│   │   │       ├── NoticeManagement.jsx
│   │   │       ├── Analytics.jsx
│   │   │       └── AdminProfile.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Navigation with role-based menu
│   │   │   ├── NotificationCenter.jsx # Real-time notifications
│   │   │   ├── ActivityFeed.jsx     # Activity log component
│   │   │   ├── StatsCard.jsx        # Reusable stats display
│   │   │   ├── StatusBadge.jsx      # Status indicators
│   │   │   ├── Timeline.jsx         # Complaint timeline
│   │   │   ├── Toast.jsx            # Toast notifications
│   │   │   └── ProtectedRoute.jsx   # Route guards
│   │   ├── api.js               # Axios instance with interceptors
│   │   ├── App.jsx              # Main app component with routing
│   │   ├── App.css              # Global styles with dark mode
│   │   └── main.jsx             # React entry point
│   ├── public/
│   ├── .env                     # Frontend environment variables
│   └── package.json
│
├── DEPLOYMENT.md                # Deployment guide
└── README.md                    # This file
```

---

## 🚀 Getting Started

### **Prerequisites**
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### **Installation**

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tenantHub
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

   Create `.env` file:
   ```env
   MONGO_URI=mongodb://localhost:27017/tenanthub
   # or use MongoDB Atlas connection string
   JWT_SECRET=your_secure_jwt_secret_key_here
   PORT=5000
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

   Create `.env` file:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

### **Running the Application**

1. **Start MongoDB** (if using local instance)
   ```bash
   mongod
   ```

2. **Start Backend Server**
   ```bash
   cd backend
   node index.js
   # or
   npm start
   ```
   Server runs on `http://localhost:5000`

3. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   Application runs on `http://localhost:5173`

4. **Access the Application**
   - Open browser to `http://localhost:5173`
   - Register as a new user (select role: tenant or admin)
   - Login and explore features

### **Default Test Accounts** (if seeded)
- **Admin**: admin@tenanthub.com / admin123
- **Tenant**: tenant@tenanthub.com / tenant123

---

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control middleware
- Protected API routes
- CORS configuration for production
- Input validation and sanitization
- Secure environment variable management

---

## 🌐 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:
- Vercel (Frontend)
- Render/Railway (Backend)
- MongoDB Atlas (Database)
- Environment configuration
- Production optimizations

---

## 📝 API Endpoints

### **Authentication**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### **Tenant Routes** (Protected)
- `GET /api/complaints` - Get user complaints
- `POST /api/complaints` - Create complaint
- `PATCH /api/complaints/:id` - Update complaint
- `GET /api/notices` - Get all notices
- `GET /api/rent` - Get rent records
- `GET /api/notifications` - Get user notifications

### **Admin Routes** (Admin Only)
- `GET /api/admin/users` - Get all users
- `PATCH /api/admin/users/:id` - Update user
- `GET /api/admin/complaints` - Get all complaints
- `PATCH /api/admin/complaints/:id/status` - Update complaint status
- `POST /api/admin/notices` - Create notice
- `PUT /api/admin/notices/:id` - Update notice
- `DELETE /api/admin/notices/:id` - Delete notice
- `GET /api/admin/analytics/overview` - Get system statistics
- `GET /api/admin/analytics/complaints` - Get complaint analytics

### **Real-time Events** (Socket.IO)
- `notification` - New notification received
- `complaint-updated` - Complaint status changed
- `activity-created` - New activity logged

---

## 🎯 Future Enhancements

- [ ] Email/SMS notifications via Twilio/SendGrid
- [ ] Payment gateway integration for rent
- [ ] Document upload for complaints
- [ ] Advanced search and filtering
- [ ] Export reports (PDF/Excel)
- [ ] Mobile app (React Native)
- [ ] Multi-property support
- [ ] Visitor management system
- [ ] Amenity booking system
- [ ] Community forum/chat

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Built with ❤️ for modern apartment communities.

**TenantHub** - Connecting residents and management through technology.

---

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: support@tenanthub.com (if applicable)

---

**Built for seamless property management and exceptional resident experience.** 