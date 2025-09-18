# MERN Stack Internship Assignment

Drive Link: https://drive.google.com/drive/folders/1ubkoRxkCvNbK7lNkNgrAbUfUdhWKu_vl?usp=sharing

A comprehensive student management system built with the MERN stack featuring authentication, role-based access control, and dashboard CRUD operations.

## 🚀 Features

### Authentication
- ✅ Sign Up and Login with email & password
- ✅ JWT authentication with secure token handling
- ✅ Password hashing using bcrypt
- ✅ Email verification system
- ✅ Forgot password functionality
- ✅ Change password from dashboard

### User Roles
- ✅ **Admin**: Can view, add, edit, and delete student records
- ✅ **Student**: Can view and update their own profile

### Dashboards
- ✅ **Admin Dashboard**: 
  - View all students with pagination
  - Add new students
  - Edit existing student records
  - Delete student records
  - Search and filter functionality
  - Statistics overview
- ✅ **Student Dashboard**:
  - View personal profile
  - Update profile information
  - Course progress tracking

### Student Entity
- ✅ Name
- ✅ Email
- ✅ Course (e.g., "MERN Bootcamp")
- ✅ Enrollment Date
- ✅ Email verification status

### Bonus Features
- ✅ Redux for state management
- ✅ Logout functionality
- ✅ Pagination in admin student list
- ✅ Email verification on signup
- ✅ Forgot password with email reset
- ✅ Change password functionality
- ✅ Responsive design
- ✅ Form validation
- ✅ Toast notifications
- ✅ Loading states
- ✅ Error handling

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- Redux Toolkit for state management
- React Router for routing
- React Hook Form with Yup validation
- Tailwind CSS for styling
- Axios for API calls
- React Toastify for notifications
- Lucide React for icons

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Nodemailer for email functionality
- Rate limiting and security middleware
- CORS enabled

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd mern-internship-assignment
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Copy the environment files and configure them:

```bash
cp .env.example .env
cp .env.local.example .env.local
```

Update the `.env` file with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/mern_internship
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d
EMAIL_FROM=your-email@gmail.com
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
FRONTEND_URL=http://localhost:5173
```

### 4. Database Setup
If using local MongoDB:
```bash
# Start MongoDB service
mongod

# Create database (will be created automatically on first run)
```

If using MongoDB Atlas:
1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get your connection string
3. Update `MONGODB_URI` in `.env`

### 5. Email Configuration
For Gmail SMTP:
1. Enable 2-factor authentication on your Google account
2. Generate an app password
3. Use your email and app password in the `.env` file

### 6. Run the Application
Development mode (both frontend and backend):
```bash
npm run dev
```

Run backend only:
```bash
npm run server
```

Run frontend only:
```bash
npm run client
```

### 7. Create Admin User
Access the signup page and create an admin account, or use the demo credentials provided in the login page.

## 🌐 Deployment

### Frontend (Netlify/Vercel)
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify or Vercel
3. Set environment variables in your deployment platform

### Backend (Railway/Render/Heroku)
1. Set all environment variables
2. Deploy the server folder
3. Ensure MongoDB Atlas is configured for production

### Database (MongoDB Atlas)
1. Create a production cluster
2. Update connection string in production environment variables

## 📱 Usage

### Demo Credentials
- **Admin**: admin@example.com / password123
- **Student**: student@example.com / password123

### API Endpoints

#### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/verify-email/:token` - Verify email
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:token` - Reset password
- `POST /api/auth/change-password` - Change password
- `GET /api/auth/me` - Get current user

#### Students (Admin only)
- `GET /api/students` - Get all students (with pagination)
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student
- `GET /api/students/stats/overview` - Get student statistics

#### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

## 🔧 Development

### Code Structure
```
├── server/                 # Backend code
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── utils/             # Utility functions
│   └── index.js           # Server entry point
├── src/                   # Frontend code
│   ├── components/        # Reusable components
│   ├── pages/             # Page components
│   ├── store/             # Redux store and slices
│   ├── contexts/          # React contexts
│   ├── services/          # API services
│   └── App.tsx            # Main app component
├── public/                # Static assets
└── package.json           # Dependencies and scripts
```

### Key Components
- **Authentication Flow**: JWT-based with refresh logic
- **Role-Based Access**: Middleware protecting admin routes
- **Form Validation**: React Hook Form with Yup schemas
- **State Management**: Redux Toolkit for global state
- **Responsive Design**: Mobile-first Tailwind CSS

### Security Features
- Password hashing with bcrypt
- JWT token authentication
- Rate limiting
- CORS configuration
- Input validation and sanitization
- Protected routes

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string format
   - Verify network access for MongoDB Atlas

2. **Email Not Sending**
   - Check Gmail app password setup
   - Verify SMTP credentials
   - Check spam folder

3. **CORS Issues**
   - Verify `FRONTEND_URL` in backend `.env`
   - Check CORS configuration in server

4. **Build Errors**
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility

## 📋 Testing

### Manual Testing Checklist
- [ ] User registration with email verification
- [ ] User login and logout
- [ ] Password reset flow
- [ ] Admin can CRUD students
- [ ] Student can view/edit profile
- [ ] Responsive design on mobile/tablet
- [ ] Form validations work
- [ ] Protected routes redirect properly

### Test Credentials
Use the demo credentials provided in the login page for testing different user roles.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for educational purposes as part of an internship assignment.

## 🔗 Demo

[Live Demo URL] - (Replace with your deployed application URL)

## 📞 Support

For questions or issues, please create an issue in the repository or contact [your-email@example.com].

---

**Built with ❤️ for MERN Stack Internship Assignment**
