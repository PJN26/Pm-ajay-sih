# 🚀 Quick Setup Guide - Demo Credentials

## Step 1: Seed Complete Database (Recommended)

Run this command to create components, roles, agencies, and demo users:

```bash
cd backend
npm run seed:all
```

This will create:
- ✅ 3 Components (PM-AJAY Infrastructure, Health Systems, Community Programs)
- ✅ 6 Roles (Central Admin, State Officer, District Officer, Agency User, Technical Support, Auditor)
- ✅ 9 Agencies (State & District health departments across India)
- ✅ 11 Demo User accounts with different roles

**OR** if you only want to create demo users (requires roles and agencies to exist):

```bash
cd backend
npm run seed:demo
```

---

## Step 2: Start the Application

### Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

---

## Step 3: Login with Demo Credentials

Navigate to: http://localhost:3000/login

### Quick Login Options (Click to Login):

The login page now shows **4 quick login buttons**:

1. **Central Administrator** (Blue)
   - Username: `central_admin`
   - Full system access

2. **State Agency - UP** (Purple)
   - Username: `up_nodal`
   - State Health Department access

3. **District Agency - Lucknow** (Green)
   - Username: `district_lucknow`
   - District Health Society access

4. **Executing Agency** (Yellow)
   - Username: `agency_exec`
   - Project execution access

**All passwords:** `Admin@123`

---

## Complete Demo Account List

### 1. Central Administrator
```
Username: central_admin
Email: admin@pmajay.gov.in
Password: Admin@123
Role: Central Administrator
```

### 2. State Officer - Uttar Pradesh
```
Username: up_nodal
Email: shd.up@pmajay.gov.in
Password: Admin@123
Role: State Officer
Agency: State Health Department - UP
```

### 3. District Officer - Lucknow
```
Username: district_lucknow
Email: dhs.lucknow@pmajay.gov.in
Password: Admin@123
Role: District Officer
Agency: District Health Society - Lucknow
```

### 4. State Officer - Maharashtra
```
Username: mh_nodal
Email: srhm.mh@pmajay.gov.in
Password: Admin@123
Role: State Officer
Agency: State Rural Health Mission - MH
```

### 5. State Officer - Bihar
```
Username: bihar_nodal
Email: shd.bihar@pmajay.gov.in
Password: Admin@123
Role: State Officer
Agency: State Health Department - Bihar
```

### 6. District Officer - Patna
```
Username: district_patna
Email: dpu.patna@pmajay.gov.in
Password: Admin@123
Role: District Officer
Agency: District Planning Unit - Patna
```

### 7. State Officer - West Bengal
```
Username: wb_nodal
Email: shd.wb@pmajay.gov.in
Password: Admin@123
Role: State Officer
Agency: State Health Department - WB
```

### 8. Executing Agency - Kolkata
```
Username: agency_exec
Email: chcn.kolkata@pmajay.gov.in
Password: Admin@123
Role: Agency User
Agency: CHC Network - Kolkata
```

### 9. State Officer - Rajasthan
```
Username: rj_nodal
Email: shd.rj@pmajay.gov.in
Password: Admin@123
Role: State Officer
Agency: State Health Department - Rajasthan
```

### 10. Technical Support
```
Username: nhsrc_tech
Email: nhsrc@pmajay.gov.in
Password: Admin@123
Role: Technical Support
Agency: NHSRC
```

### 11. Central Auditor
```
Username: auditor_central
Email: auditor@pmajay.gov.in
Password: Admin@123
Role: Auditor
```

---

## Features by Role

### Central Administrator:
✅ View all projects across India  
✅ Manage all agencies  
✅ Access all reports  
✅ System administration  
✅ User management  
✅ Audit logs  

### State Officer:
✅ View state projects  
✅ Edit state projects  
✅ Manage state agencies  
✅ State-level reports  
✅ Fund tracking for state  

### District Officer:
✅ View district projects  
✅ Edit district projects  
✅ Upload documents  
✅ Update milestones  
✅ District reports  

### Agency User (Executing):
✅ View assigned projects  
✅ Update project status  
✅ Report progress  
✅ Upload deliverables  

### Technical Support:
✅ View all projects (read-only)  
✅ Provide technical guidance  
✅ Access reports  
✅ Quality assurance  

### Auditor:
✅ View all projects (read-only)  
✅ Access all reports  
✅ Audit trail access  
✅ Financial review  

---

## Testing Scenarios

### Scenario 1: Central Admin Workflow
1. Login as `central_admin`
2. Go to Dashboard - see all 8 KPIs
3. Click "Analytics" - view comprehensive charts
4. Click "Agencies" - see all 22 agencies
5. Click "Projects" - see all 10 projects
6. Click "Agency Relations" - view relationship matrix
7. Click "Fund Tracking" - monitor all funds

### Scenario 2: State Officer Workflow
1. Login as `up_nodal`
2. View projects in Uttar Pradesh
3. Check fund utilization for state
4. Update project milestones
5. Generate state reports

### Scenario 3: District Officer Workflow
1. Login as `district_lucknow`
2. View Lucknow district projects
3. Upload progress documents
4. Update milestone completion
5. Report beneficiary data

### Scenario 4: Executing Agency Workflow
1. Login as `agency_exec`
2. View assigned projects
3. Update execution status
4. Upload deliverables
5. Report resource utilization

---

## Troubleshooting

### Issue: "Invalid credentials"
**Solution:**
1. Make sure you ran `npm run seed:demo`
2. Check username spelling (case-sensitive)
3. Verify password is exactly: `Admin@123`
4. Clear browser cache
5. Check backend is running

### Issue: "Demo users not showing on login page"
**Solution:**
1. Refresh the page (Ctrl+R or Cmd+R)
2. Clear browser cache
3. Check console for errors
4. Verify frontend is running on port 3000

### Issue: "Cannot connect to database"
**Solution:**
1. Ensure MongoDB is running
2. Check MongoDB connection string in `.env`
3. Verify MongoDB port (default: 27017)

---

## Quick Commands

### Reseed demo users:
```bash
cd backend
npm run seed:demo
```

### Start everything:
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2  
cd frontend && npm run dev
```

### Check if users were created:
```bash
# In MongoDB shell or Compass
db.users.find({ username: { $in: ['central_admin', 'up_nodal', 'district_lucknow'] } })
```

---

## Security Notes

⚠️ **Important:**
- These are DEMO credentials only
- Never use in production
- Change all passwords in production
- Implement proper authentication in production
- Enable MFA for production accounts

---

## Next Steps

After logging in:
1. ✅ Explore the enhanced dashboard
2. ✅ Check agency-project relationships
3. ✅ Monitor fund flows
4. ✅ View analytics and charts
5. ✅ Test different user roles
6. ✅ Generate reports

---

## Support

For help with demo credentials:
- See: `DEMO_CREDENTIALS.md` for complete list
- See: `ALL_FEATURES_COMPLETE.md` for feature guide
- See: `QUICK_REFERENCE.md` for quick navigation

---

**Last Updated:** December 2024

**Status:** ✅ Demo Credentials Active

---
