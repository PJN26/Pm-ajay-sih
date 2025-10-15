# PM-AJAY CONNECT

**Unified Digital Platform for Mapping, Coordination, and Monitoring of Implementing and Executing Agencies**

## 🎯 Problem Statement (SIH25153)
Mapping of Implementing and Executing Agencies across PM-AJAY Components

## 📋 Overview

PM-AJAY CONNECT is a centralized governance dashboard designed for the Pradhan Mantri Anusuchit Jaati Abhuyday Yojana (PM-AJAY), a major scheme by the Ministry of Social Justice and Empowerment (MoSJE).

### PM-AJAY Components:
1. **Adarsh Gram Yojana** - Model Villages
2. **Grants-in-Aid (GIA)** - Support to NGOs
3. **Construction of Hostels** - For SC Students

## 🚀 Key Features

- 🗺 **Agency Mapping & Repository** - Centralized directory with hierarchical mapping
- 💰 **Fund Flow Tracker** - Real-time tracking integrated with PFMS
- 📊 **Real-Time Dashboard** - Live visualization of projects, funds, and performance
- 🗃 **Project Lifecycle Tracker** - Digital workflow from creation to closure
- 🔐 **Role-Based Access Control** - Multi-level authentication (Central/State/District/Agency)
- 💬 **Communication Module** - Integrated messaging and document exchange
- 🧮 **Accountability & Audit Log** - Complete transparency and traceability

## 🏗 Architecture

### Backend
- **Framework**: Node.js with Express
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT + bcrypt
- **API**: RESTful APIs

### Frontend
- **Framework**: React.js with Vite
- **Styling**: TailwindCSS
- **Visualization**: Chart.js / Plotly
- **State Management**: Redux Toolkit

### Infrastructure
- **Database**: MongoDB (Local or Atlas Cloud)
- **Security**: SSL/HTTPS, JWT tokens, bcrypt hashing
- **Integration**: PFMS API, Government OAuth

## 📁 Project Structure

```
pm-ajay-connect/
├── backend/               # Node.js + Express API
│   ├── src/
│   │   ├── config/       # Database & environment config
│   │   ├── controllers/  # Request handlers
│   │   ├── models/       # Database models
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Authentication & validation
│   │   ├── services/     # Business logic
│   │   └── utils/        # Helper functions
│   ├── migrations/       # Database migrations
│   └── tests/           # Unit & integration tests
│
├── frontend/             # React application
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   ├── store/       # Redux store
│   │   ├── utils/       # Helper functions
│   │   └── assets/      # Static assets
│   └── public/          # Public assets
│
└── docs/                # Documentation
```

## � Quick Start

### **📌 NEW USER? START HERE!**
👉 **Read [START_HERE.md](START_HERE.md)** - Your complete getting started guide!
👉 **MongoDB Setup**: [MONGODB_SETUP.md](MONGODB_SETUP.md) - Complete MongoDB installation guide
👉 **Migration Info**: [MONGODB_MIGRATION.md](MONGODB_MIGRATION.md) - PostgreSQL to MongoDB migration details

### **⚡ Super Quick Setup (Automated)**
```powershell
# Run this in PowerShell as Administrator
cd e:\SIH2k25_2\pm-ajay-connect
.\setup.ps1
```

### **📚 Detailed Setup Guides**
- **[MONGODB_SETUP.md](MONGODB_SETUP.md)** - MongoDB installation and configuration
- **[QUICKSTART.md](QUICKSTART.md)** - 5-minute manual setup
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete step-by-step guide with troubleshooting
- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - API endpoints reference

### **🎯 For Hackathon Teams**
- **[DEMO_CHECKLIST.md](DEMO_CHECKLIST.md)** - Pre-demo checklist
- **[PRESENTATION_GUIDE.md](PRESENTATION_GUIDE.md)** - Presentation script & tips
- **[FEATURES.md](FEATURES.md)** - Complete feature list (150+ items)
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Technical summary for judges

### Prerequisites
- Node.js (v18+)
- **MongoDB (v5.0+)** - [Installation Guide](MONGODB_SETUP.md)
- npm or yarn

### Manual Setup

**1. Install MongoDB**:
Follow [MONGODB_SETUP.md](MONGODB_SETUP.md) for detailed instructions.

Quick install:
- Windows: Download from https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

**2. Backend Setup**:
```powershell
cd backend
npm install
cp .env.example .env
# Edit .env - Update MONGODB_URI if needed
npm run seed    # Seed database with test data
npm run dev     # Start backend server
```

**3. Frontend Setup** (new terminal):
```powershell
cd frontend
npm install
cp .env.example .env
npm run dev     # Start frontend
```

**4. Access Application**:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Login: `central_admin` / `Admin@123`
npm run migrate
npm run seed
npm run dev
```

**Frontend (new terminal):**
```powershell
cd frontend
npm install
cp .env.example .env
# Configure API endpoint in .env
npm run dev
```

## 🔑 Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/pmajay
JWT_SECRET=your-secret-key
JWT_EXPIRE=30d
PFMS_API_URL=https://pfms.gov.in/api
PFMS_API_KEY=your-api-key
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=PM-AJAY CONNECT
```

## 📊 Database Schema

### Core Tables:
- **Agency** - All implementing and executing agencies
- **Component** - PM-AJAY scheme components
- **Project** - Project details and status
- **FundFlow** - Financial tracking
- **UserAccount** - User authentication
- **Role** - User roles and permissions
- **CommunicationLog** - Inter-agency messages
- **AuditLog** - System audit trail

## 🔐 User Roles

1. **Central Administrator** (MoSJE)
2. **State Nodal Officer**
3. **District Officer**
4. **Agency User**
5. **Auditor** (Read-only)

## 🔄 Workflow

1. **District Officer** creates project proposal
2. **State Nodal Department** reviews and verifies
3. **Central MoSJE** approves and sanctions funds
4. **PFMS** routes funds digitally
5. **Executing Agency** implements and reports progress
6. **Monitoring** via real-time dashboard
7. **Closure** with compliance reports

## 🤖 Future Enhancements (AI/ML)

- Predictive analytics for fund delays
- NLP chatbot for queries
- OCR for document classification
- Anomaly detection in fund flow
- Performance forecasting models

## 📄 API Documentation

API documentation available at: `http://localhost:5000/api-docs`

## 🧪 Testing

```powershell
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🚀 Deployment

Detailed deployment instructions available in `docs/DEPLOYMENT.md`

## 📝 License

Government of India - Ministry of Social Justice and Empowerment

## 👥 Team

SIH 2025 - Team ID: [Your Team ID]

## 📞 Support

For technical support, contact: [support@pmajay-connect.gov.in]

---

**Built for Smart India Hackathon 2025**
# Pm-ajay-sih
