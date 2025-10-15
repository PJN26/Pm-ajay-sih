# MongoDB Setup Guide for PM-AJAY CONNECT

## 🚀 Quick MongoDB Installation

### Option 1: MongoDB Community Edition (Recommended for Development)

#### Windows Installation

1. **Download MongoDB**:
   - Visit: https://www.mongodb.com/try/download/community
   - Select Version: 7.0 or later
   - Platform: Windows
   - Package: MSI
   - Click "Download"

2. **Install MongoDB**:
   - Run the downloaded `.msi` file
   - Choose "Complete" installation
   - ✅ Check "Install MongoDB as a Service"
   - ✅ Check "Install MongoDB Compass" (GUI tool)
   - Click "Install"

3. **Verify Installation**:
   ```powershell
   # Check if MongoDB service is running
   Get-Service -Name MongoDB
   
   # Connect to MongoDB shell
   mongosh
   ```

4. **If MongoDB Service is Not Running**:
   ```powershell
   # Start MongoDB service
   net start MongoDB
   
   # Or using Services app
   # Press Win + R, type "services.msc"
   # Find "MongoDB" service and start it
   ```

### Option 2: MongoDB Atlas (Cloud - No Installation)

1. **Create Free Account**:
   - Visit: https://www.mongodb.com/cloud/atlas/register
   - Sign up for free tier (512MB storage)

2. **Create Cluster**:
   - Choose "Create a Free Cluster"
   - Select region closest to you
   - Click "Create Cluster"

3. **Configure Access**:
   - Create database user (username/password)
   - Add IP address (0.0.0.0/0 for development)

4. **Get Connection String**:
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Update `.env`:
     ```
     MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/pmajay_connect
     ```

---

## 🔧 Configuration

### 1. Update Environment Variables

Edit `backend/.env`:
```bash
# For Local MongoDB
MONGODB_URI=mongodb://localhost:27017/pmajay_connect

# For MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pmajay_connect
```

### 2. Install Dependencies

```powershell
cd e:\SIH2k25_2\pm-ajay-connect\backend
npm install
```

### 3. Seed Database

```powershell
npm run seed
```

Expected output:
```
🌱 Starting database seeding...
✅ MongoDB Connected: localhost
📊 Database: pmajay_connect
...
✅ Created 6 users
✅ Database Seeding Completed!
```

### 4. Start Backend Server

```powershell
npm run dev
```

Expected output:
```
╔════════════════════════════════════════════════════════╗
║         PM-AJAY CONNECT - Backend API Server          ║
╚════════════════════════════════════════════════════════╝

🚀 Server running on http://localhost:5000
✅ MongoDB Connected: localhost
📊 Database: pmajay_connect
```

---

## ✅ Verification Steps

### 1. Check MongoDB Connection

**Using MongoDB Compass** (GUI):
- Open MongoDB Compass
- Connect to: `mongodb://localhost:27017`
- You should see `pmajay_connect` database
- Explore collections: `user_accounts`, `roles`, `agencies`, etc.

**Using Mongosh** (CLI):
```javascript
mongosh

// Switch to database
use pmajay_connect

// Show collections
show collections

// Count users
db.user_accounts.countDocuments()
// Should return: 6

// View a user
db.user_accounts.findOne({ username: "central_admin" })
```

### 2. Test API Endpoints

**Health Check**:
```powershell
curl http://localhost:5000/health
```

**Test Login**:
```powershell
curl -X POST http://localhost:5000/api/auth/login `
-H "Content-Type: application/json" `
-d '{\"username\":\"central_admin\",\"password\":\"Admin@123\"}'
```

---

## 🐛 Troubleshooting

### Issue 1: MongoDB Service Not Running

**Error**: `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution**:
```powershell
# Check service status
Get-Service -Name MongoDB

# Start service
net start MongoDB

# If service doesn't exist, install MongoDB first
```

### Issue 2: Port 27017 Already in Use

**Error**: `EADDRINUSE: address already in use :::27017`

**Solution**:
```powershell
# Find process using port 27017
netstat -ano | findstr :27017

# Kill the process
taskkill /PID <process_id> /F

# Restart MongoDB service
net start MongoDB
```

### Issue 3: Database Connection Timeout

**Error**: `MongooseServerSelectionError: Server selection timed out`

**Solutions**:
1. **Check MongoDB is Running**:
   ```powershell
   Get-Service -Name MongoDB
   ```

2. **Check Firewall**:
   - Ensure port 27017 is not blocked
   - Temporarily disable firewall to test

3. **Check Connection String**:
   - Verify `MONGODB_URI` in `.env`
   - For local: `mongodb://localhost:27017/pmajay_connect`
   - For Atlas: Check username, password, cluster name

4. **Increase Timeout**:
   Edit `backend/src/config/database.js`:
   ```javascript
   const options = {
     serverSelectionTimeoutMS: 30000, // Increase to 30 seconds
     socketTimeoutMS: 45000,
   };
   ```

### Issue 4: Authentication Failed

**Error**: `MongoServerError: Authentication failed`

**Solution**:
```javascript
// If using MongoDB with authentication
// Update MONGODB_URI in .env
MONGODB_URI=mongodb://username:password@localhost:27017/pmajay_connect

// Or create user in MongoDB
use pmajay_connect
db.createUser({
  user: "pmajay_user",
  pwd: "secure_password",
  roles: ["readWrite", "dbAdmin"]
})
```

### Issue 5: Seed Script Fails

**Error**: Various errors during seeding

**Solution**:
```powershell
# 1. Drop existing database
mongosh
use pmajay_connect
db.dropDatabase()

# 2. Run seed again
npm run seed

# 3. If still failing, check:
# - MongoDB is running
# - No network/firewall issues
# - Sufficient disk space
```

---

## 📊 MongoDB Commands Reference

### Basic Commands

```javascript
// Connect to MongoDB
mongosh

// Show databases
show dbs

// Use database
use pmajay_connect

// Show collections
show collections

// Count documents
db.user_accounts.countDocuments()
db.projects.countDocuments()

// Find all
db.user_accounts.find().pretty()

// Find one
db.user_accounts.findOne({ username: "central_admin" })

// Find with filter
db.projects.find({ status: "IN_PROGRESS" })

// Update document
db.user_accounts.updateOne(
  { username: "central_admin" },
  { $set: { phone: "9999999999" } }
)

// Delete document
db.user_accounts.deleteOne({ username: "test_user" })

// Drop collection
db.temp_collection.drop()

// Drop database (CAREFUL!)
db.dropDatabase()
```

### Useful Queries

```javascript
// Show all users
db.user_accounts.find({}, { username: 1, full_name: 1, email: 1 })

// Count projects by status
db.projects.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
])

// Show agencies by type
db.agencies.aggregate([
  { $group: { _id: "$agency_type", count: { $sum: 1 } } }
])

// Show fund flow summary
db.fund_flows.aggregate([
  { $group: { _id: "$status", total: { $sum: "$amount" } } }
])

// Show indexes on collection
db.user_accounts.getIndexes()

// Explain query performance
db.user_accounts.find({ username: "central_admin" }).explain("executionStats")
```

---

## 🔐 Security Best Practices

### For Production:

1. **Enable Authentication**:
   ```yaml
   # mongod.conf
   security:
     authorization: enabled
   ```

2. **Create Admin User**:
   ```javascript
   use admin
   db.createUser({
     user: "admin",
     pwd: "strong_password",
     roles: ["userAdminAnyDatabase", "dbAdminAnyDatabase"]
   })
   ```

3. **Create Application User**:
   ```javascript
   use pmajay_connect
   db.createUser({
     user: "pmajay_app",
     pwd: "app_password",
     roles: ["readWrite"]
   })
   ```

4. **Update Connection String**:
   ```
   MONGODB_URI=mongodb://pmajay_app:app_password@localhost:27017/pmajay_connect?authSource=pmajay_connect
   ```

5. **Enable TLS/SSL**:
   ```
   MONGODB_URI=mongodb://user:pass@host:27017/db?tls=true
   ```

---

## 📈 Performance Tips

1. **Monitor Performance**:
   ```javascript
   // Enable profiling
   db.setProfilingLevel(1, { slowms: 100 })
   
   // View slow queries
   db.system.profile.find().sort({ ts: -1 }).limit(5)
   ```

2. **Create Indexes**:
   ```javascript
   // Indexes are automatically created by Mongoose schemas
   // But you can add custom ones:
   db.projects.createIndex({ state: 1, district: 1 })
   ```

3. **Use Aggregation Pipeline**:
   ```javascript
   // Instead of multiple queries
   db.projects.aggregate([
     { $match: { status: "IN_PROGRESS" } },
     { $lookup: { from: "agencies", localField: "agency_id", foreignField: "_id", as: "agency" } },
     { $unwind: "$agency" }
   ])
   ```

---

## 🔄 Backup and Restore

### Backup Database

```powershell
# Backup entire database
mongodump --db=pmajay_connect --out=./backup

# Backup specific collection
mongodump --db=pmajay_connect --collection=user_accounts --out=./backup
```

### Restore Database

```powershell
# Restore entire database
mongorestore --db=pmajay_connect ./backup/pmajay_connect

# Restore specific collection
mongorestore --db=pmajay_connect --collection=user_accounts ./backup/pmajay_connect/user_accounts.bson
```

---

## ✅ Setup Checklist

- [ ] MongoDB installed and running
- [ ] MongoDB service started
- [ ] Backend dependencies installed (`npm install`)
- [ ] `.env` configured with correct `MONGODB_URI`
- [ ] Database seeded (`npm run seed`)
- [ ] Backend server started (`npm run dev`)
- [ ] Health check passes (`http://localhost:5000/health`)
- [ ] Login test successful
- [ ] MongoDB Compass connected (optional)

---

## 📞 Need Help?

1. **MongoDB Documentation**: https://docs.mongodb.com/
2. **Mongoose Documentation**: https://mongoosejs.com/docs/
3. **MongoDB University**: Free courses at https://university.mongodb.com/
4. **Community Forums**: https://www.mongodb.com/community/forums/

---

**Status**: ✅ MongoDB setup complete and tested!  
**Next Step**: Start the backend server and test login functionality!

