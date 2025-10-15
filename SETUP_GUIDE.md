# PM-AJAY CONNECT - Setup & Installation Guide

## 🎯 Quick Start Guide

This guide will help you set up and run the PM-AJAY CONNECT platform on your local machine.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v14 or higher) - [Download](https://www.postgresql.org/download/)
- **Git** - [Download](https://git-scm.com/)
- **Code Editor** (VS Code recommended) - [Download](https://code.visualstudio.com/)

---

## 🚀 Installation Steps

### Step 1: Clone or Navigate to the Project

If you're already in the project folder (`e:\SIH2k25_2\pm-ajay-connect`), skip to Step 2.

### Step 2: Setup PostgreSQL Database

#### Windows PowerShell Commands:

```powershell
# Start PostgreSQL service (if not running)
net start postgresql-x64-14

# Connect to PostgreSQL
psql -U postgres

# In PostgreSQL shell:
CREATE DATABASE pmajay_connect;
\q
```

#### Alternative: Using pgAdmin
1. Open pgAdmin
2. Right-click on "Databases"
3. Select "Create" > "Database"
4. Name: `pmajay_connect`
5. Click "Save"

### Step 3: Setup Backend

Open PowerShell in the project root and run:

```powershell
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Edit .env file with your database credentials
# Open .env in notepad
notepad .env
```

#### Update the following in `.env`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pmajay_connect
DB_USER=postgres
DB_PASSWORD=your_postgres_password
JWT_SECRET=your-secret-key-change-this
```

#### Run Database Migrations:

```powershell
# Create database tables
npm run migrate

# Seed initial data (roles, components, sample users)
npm run seed
```

#### Start Backend Server:

```powershell
# Development mode (with auto-reload)
npm run dev

# The server will start on http://localhost:5000
```

**✅ Backend is now running!**

---

### Step 4: Setup Frontend

Open a **NEW PowerShell window** (keep backend running):

```powershell
# Navigate to project root
cd e:\SIH2k25_2\pm-ajay-connect

# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# The default values should work, but you can edit if needed
# notepad .env
```

#### Start Frontend Development Server:

```powershell
# Start the React app
npm run dev

# The app will start on http://localhost:3000
```

**✅ Frontend is now running!**

---

## 🎉 Access the Application

1. Open your browser and navigate to: **http://localhost:3000**
2. You should see the PM-AJAY CONNECT login page

### Default Login Credentials:

| Role | Username | Password | Access Level |
|------|----------|----------|--------------|
| Central Administrator | `central_admin` | `Admin@123` | Full system access |
| State Nodal Officer | `up_nodal` | `Admin@123` | State-level access |
| District Officer | `district_lucknow` | `Admin@123` | District-level access |
| Agency User | `agency_user1` | `Admin@123` | Agency-specific access |
| Auditor | `auditor1` | `Admin@123` | Read-only access |

---

## 📁 Project Structure

```
pm-ajay-connect/
├── backend/                 # Node.js + Express API
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── middleware/     # Auth, audit, error handling
│   │   ├── routes/         # API endpoints
│   │   └── server.js       # Main server file
│   ├── package.json
│   └── .env
│
├── frontend/               # React + Vite application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── store/         # Redux store
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## 🔧 Troubleshooting

### Issue: Database Connection Failed

**Solution:**
1. Ensure PostgreSQL is running:
   ```powershell
   net start postgresql-x64-14
   ```
2. Check database credentials in `backend/.env`
3. Verify database exists:
   ```powershell
   psql -U postgres -l
   ```

### Issue: Port Already in Use

**Backend (Port 5000):**
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Frontend (Port 3000):**
```powershell
# Find and kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: npm install fails

**Solution:**
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules
rm package-lock.json

# Reinstall
npm install
```

### Issue: Migration fails

**Solution:**
```powershell
# Drop and recreate database
psql -U postgres
DROP DATABASE pmajay_connect;
CREATE DATABASE pmajay_connect;
\q

# Run migrations again
npm run migrate
npm run seed
```

---

## 🌐 API Endpoints

Once the backend is running, you can test the API:

- **Health Check:** http://localhost:5000/health
- **API Documentation:** http://localhost:5000/
- **Login:** POST http://localhost:5000/api/auth/login

### Testing with cURL (PowerShell):

```powershell
# Health check
Invoke-RestMethod -Uri "http://localhost:5000/health"

# Login
$body = @{
    username = "central_admin"
    password = "Admin@123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" `
    -Method POST `
    -Body $body `
    -ContentType "application/json"
```

---

## 📊 Database Tables

The system includes the following main tables:

1. **roles** - User roles and permissions
2. **components** - PM-AJAY scheme components
3. **agencies** - Implementing and executing agencies
4. **user_accounts** - System users
5. **projects** - Project details
6. **fund_flows** - Financial transactions
7. **communication_logs** - Inter-user messages
8. **audit_logs** - System audit trail
9. **project_milestones** - Project milestones
10. **project_documents** - Document storage
11. **notifications** - User notifications

---

## 🔐 Security Notes

1. **Change default passwords** in production
2. **Update JWT_SECRET** in `.env` to a strong random string
3. **Enable HTTPS** in production
4. **Set up proper firewall rules**
5. **Regular database backups**

---

## 🎨 Frontend Features

- ✅ Responsive design (mobile-friendly)
- ✅ Role-based access control
- ✅ Real-time dashboard
- ✅ Data visualization
- ✅ Secure authentication
- ✅ Toast notifications

---

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Edge
- ✅ Safari

---

## 🆘 Need Help?

If you encounter any issues:

1. Check the console logs (both terminal and browser)
2. Verify all prerequisites are installed
3. Ensure database is running
4. Check if ports 3000 and 5000 are available
5. Review error messages in terminal

---

## 📝 Next Steps

After successful setup:

1. Explore the dashboard
2. Create test projects
3. Try different user roles
4. Review API endpoints
5. Customize for your needs

---

## 🎉 Success!

You should now have PM-AJAY CONNECT running locally!

**Backend:** http://localhost:5000
**Frontend:** http://localhost:3000

Happy coding! 🚀
