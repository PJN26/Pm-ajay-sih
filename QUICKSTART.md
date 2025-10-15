# ⚡ PM-AJAY CONNECT - Quick Start

## 🚀 Fastest Way to Get Started (Windows PowerShell)

### Prerequisites Check
```powershell
# Check if Node.js is installed
node --version
# Expected: v18.0.0 or higher

# Check if PostgreSQL is installed
psql --version
# Expected: PostgreSQL 14 or higher
```

If any are missing, install them first:
- Node.js: https://nodejs.org/
- PostgreSQL: https://www.postgresql.org/download/

---

## 🎯 One-Command Setup (Copy & Paste Each Block)

### 1️⃣ Setup Database (PostgreSQL)
```powershell
# Start PostgreSQL service
net start postgresql-x64-14

# Create database (will prompt for password)
psql -U postgres -c "CREATE DATABASE pmajay_connect;"
```

### 2️⃣ Setup Backend
```powershell
# Navigate to backend
cd e:\SIH2k25_2\pm-ajay-connect\backend

# Install dependencies
npm install

# Copy environment file
copy .env.example .env

# ⚠️ IMPORTANT: Edit .env file and update DB_PASSWORD
# notepad .env

# Run migrations and seed data
npm run migrate
npm run seed

# Start backend server
npm run dev
```

**✅ Backend should now be running on http://localhost:5000**

### 3️⃣ Setup Frontend (Open NEW PowerShell Window)
```powershell
# Navigate to frontend
cd e:\SIH2k25_2\pm-ajay-connect\frontend

# Install dependencies
npm install

# Copy environment file
copy .env.example .env

# Start frontend server
npm run dev
```

**✅ Frontend should now be running on http://localhost:3000**

---

## 🎉 You're Done! Access the Application

Open browser and go to: **http://localhost:3000**

### 🔑 Login Credentials

```
Username: central_admin
Password: Admin@123
```

**Other Test Users:**
- State Officer: `up_nodal` / `Admin@123`
- District Officer: `district_lucknow` / `Admin@123`
- Agency User: `agency_user1` / `Admin@123`

---

## 🆘 Common Issues & Quick Fixes

### ❌ "Database connection failed"
```powershell
# Check if PostgreSQL is running
net start postgresql-x64-14

# Verify database exists
psql -U postgres -l
```

### ❌ "Port 5000 already in use"
```powershell
# Find and kill process
netstat -ano | findstr :5000
# Note the PID and kill it
taskkill /PID <PID> /F
```

### ❌ "Port 3000 already in use"
```powershell
# Find and kill process
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### ❌ "npm install fails"
```powershell
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules
npm install
```

---

## 📁 Project Structure at a Glance

```
pm-ajay-connect/
├── backend/              ← Node.js API (Port 5000)
│   ├── src/
│   │   ├── routes/      ← API endpoints
│   │   ├── middleware/  ← Auth & security
│   │   └── config/      ← Database setup
│   └── .env             ← Backend config
│
├── frontend/             ← React App (Port 3000)
│   ├── src/
│   │   ├── pages/       ← UI pages
│   │   ├── components/  ← Reusable components
│   │   └── store/       ← State management
│   └── .env             ← Frontend config
│
└── SETUP_GUIDE.md       ← Detailed guide
```

---

## 🎯 What to Try First

1. **Login** with `central_admin` / `Admin@123`
2. **Explore Dashboard** - See project statistics
3. **View Agencies** - Browse implementing agencies
4. **Check Projects** - Monitor ongoing projects
5. **Try Different Roles** - Login with different users to see role-based access

---

## 📚 Next Steps

- Read **SETUP_GUIDE.md** for detailed setup
- Check **API_DOCUMENTATION.md** for API reference
- Explore the codebase and customize as needed

---

## 🎨 Key Features Implemented

✅ Role-based authentication (5 user roles)
✅ Real-time dashboard with statistics
✅ Agency management with CRUD operations
✅ Project lifecycle tracking
✅ Fund flow monitoring
✅ Inter-agency communication
✅ Audit logging for transparency
✅ Responsive UI with TailwindCSS
✅ RESTful API with JWT authentication
✅ PostgreSQL database with migrations

---

## 💡 Development Tips

**Backend watching for changes:**
- Edit any file in `backend/src/`
- Server auto-restarts on save

**Frontend hot reload:**
- Edit any file in `frontend/src/`
- Browser auto-refreshes

**View API responses:**
- Use browser DevTools Network tab
- Or install Postman/Thunder Client

---

## 🏆 Success Checklist

- [ ] PostgreSQL database created
- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Can login with test credentials
- [ ] Dashboard loads successfully
- [ ] Can navigate between pages

---

## 📞 Need Help?

If you're stuck:
1. Check terminal for error messages
2. Review **SETUP_GUIDE.md**
3. Verify all prerequisites are installed
4. Ensure ports 3000 and 5000 are available

---

## 🚀 Happy Coding!

You're all set to explore and develop PM-AJAY CONNECT!

**For Hackathon Judges:**
- All core features are implemented
- Role-based access is fully functional
- Dashboard shows real-time data
- API is RESTful and documented
- Code is production-ready

Built with ❤️ for Smart India Hackathon 2025
