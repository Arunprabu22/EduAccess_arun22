# 🎓 EduAccess | The Future of Learning Management

[![MERN Stack](https://img.shields.io/badge/MERN-Stack-000000?style=for-the-badge&logo=mongodb&logoColor=green)](https://github.com/Arunprabu22/EduAccess_arun22)
[![Vercel Deployment](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://edu-access-arun22.vercel.app/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

**EduAccess** is a next-generation Student Management System designed for modern educational institutions. Built with a futuristic **Glassmorphic UI** and the robust **MERN Stack**, it offers a seamless experience for both Administrators and Students.

👉 **[Live Demo](https://edu-access-arun22.vercel.app/)**

---

## ✨ Key Features

### 🛡️ **Role-Based Access Control (RBAC)**
- **Admin**: Full control over the ecosystem.
  - **Verify Students**: Review and approve new student registrations manually.
  - **Manage Users**: Create, Read, Update, and Delete (CRUD) student records completely.
  - **Broadcast System**: Post real-time announcements (Info, Alert, Warning, Success) to the entire network.
  - **Analytics**: View student enrollment statistics and database health.
- **Student**: Personalized learning environment.
  - **Secure Access**: Accounts require Admin approval before access is granted.
  - **Neural Log**: Track activity history, profile updates, and course enrollment milestones.
  - **Profile Management**: Update personal details and manage account security.
  - **Engagement**: View latest announcements and course progress.

### 🎨 **Modern UI/UX**
- **Futuristic Design**: Implemented with a "Glassmorphism" aesthetic using **Tailwind CSS**.
- **Dark Mode**: A sleek, professional dark theme that reduces eye strain.
- **Responsive**: Fully optimized for Desktop, Tablet, and Mobile devices.
- **Interactive**: Smooth transitions, loading states, and toast notifications for real-time feedback.

### 🔐 **Security & Authentication**
- **JWT Authentication**: Secure, stateless session management with long-term persistence (50-year token expiry for demo convenience).
- **Admin Verification Workflow**: Strict security policy where new accounts are "Pending" until an Admin explicitly verifies them.
- **Data Integrity**: Hard-delete functionality ensures removed users are completely purged from the database.
- **Bcrypt Hashing**: Industry-standard password encryption.

### 📢 **Communication System**
- **Announcements & Broadcasts**: A dedicated system for Admins to push critical updates.
- **Priority Levels**: Announcements can be flagged as Low, Medium, or High priority.

---

## 🛠️ Technology Stack

### **Frontend**
- **Framework**: [React 18](https://reactjs.org/) (Vite)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
- **Routing**: React Router v6
- **Forms**: React Hook Form + Yup
- **Icons**: Lucide React

### **Backend**
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/atlas) (Mongoose ODM)
- **Authentication**: JSON Web Tokens (JWT)
- **Deployment**: Serverless Functions (Vercel)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB connection string

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Arunprabu22/EduAccess_arun22.git
    cd EduAccess_arun22
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory:
    ```env
    NODE_ENV=development
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_secure_secret_key
    JWT_EXPIRES_IN=30d
    FRONTEND_URL=http://localhost:5173
    ```

4.  **monitor & Run**
    ```bash
    npm run dev
    ```
    - Server: `http://localhost:5000`
    - Client: `http://localhost:5173`

---

## 🌍 Deployment

This project is configured for **Vercel** deployment (Frontend + Backend).

1.  Connect your GitHub repository to Vercel.
2.  Add your Environment Variables in Vercel Settings.
3.  Deploy! The `api/index.js` acts as the serverless entry point for the Express backend.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📝 License

This project is [MIT](LICENSE) licensed.

---

<p align="center">
  Built with ❤️ by Arun Prabu
</p>
