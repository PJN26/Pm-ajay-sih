# 🔐 Demo Credentials - PM-AJAY CONNECT

## Demo User Accounts

### 1. Central Administrator
```
Email: admin@pmajay.gov.in
Password: Admin@123
Role: Central Administrator
Access: Full system access
```

### 2. State Health Department - Uttar Pradesh
```
Email: shd.up@pmajay.gov.in
Password: SHD_UP@123
Role: State Agency Admin
Agency: State Health Department - Uttar Pradesh
Agency Code: SHD-UP-001
Access: 
  - View/Edit projects in Uttar Pradesh
  - Manage agency details
  - Track fund utilization
  - Submit reports
```

### 3. District Health Society - Lucknow
```
Email: dhs.lucknow@pmajay.gov.in
Password: DHS_LKO@123
Role: District Agency Admin
Agency: District Health Society - Lucknow
Agency Code: DHS-LKO-001
Access:
  - View/Edit district projects
  - Manage local implementation
  - Track milestones
  - Upload documents
```

### 4. State Rural Health Mission - Maharashtra
```
Email: srhm.mh@pmajay.gov.in
Password: SRHM_MH@123
Role: State Agency Admin
Agency: State Rural Health Mission - Maharashtra
Agency Code: SRHM-MH-002
Access:
  - Rural health project management
  - Fund flow monitoring
  - Agency coordination
```

### 5. State Health Department - Bihar
```
Email: shd.bihar@pmajay.gov.in
Password: SHD_BR@123
Role: State Agency Admin
Agency: State Health Department - Bihar
Agency Code: SHD-BR-003
Access:
  - State-level project oversight
  - Budget management
  - Performance reporting
```

### 6. District Planning Unit - Patna
```
Email: dpu.patna@pmajay.gov.in
Password: DPU_PTN@123
Role: District Agency Admin
Agency: District Planning Unit - Patna
Agency Code: DPU-PTN-004
Access:
  - District planning
  - Project execution
  - Beneficiary tracking
```

### 7. State Health Department - West Bengal
```
Email: shd.wb@pmajay.gov.in
Password: SHD_WB@123
Role: State Agency Admin
Agency: State Health Department - West Bengal
Agency Code: SHD-WB-005
Access:
  - State project management
  - Fund allocation
  - Quality monitoring
```

### 8. Community Health Center Network - Kolkata
```
Email: chcn.kolkata@pmajay.gov.in
Password: CHCN_KOL@123
Role: Executing Agency
Agency: Community Health Center Network - Kolkata
Agency Code: CHCN-KOL-006
Access:
  - Execute assigned projects
  - Report progress
  - Manage resources
```

### 9. State Health Department - Rajasthan
```
Email: shd.rj@pmajay.gov.in
Password: SHD_RJ@123
Role: State Agency Admin
Agency: State Health Department - Rajasthan
Agency Code: SHD-RJ-007
Access:
  - Desert area health programs
  - Remote monitoring
  - Mobile health units
```

### 10. National Health Systems Resource Centre
```
Email: nhsrc@pmajay.gov.in
Password: NHSRC@123
Role: Technical Support Agency
Agency: National Health Systems Resource Centre
Agency Code: NHSRC-001
Access:
  - Technical guidance
  - Quality assurance
  - Training programs
  - Best practices
```

---

## Quick Login Guide

### For Testing Different Roles:

1. **Central Administrator** - Use for full system access and oversight
   - Email: `admin@pmajay.gov.in`
   - Password: `Admin@123`

2. **State Agency (UP)** - Use for state-level operations
   - Email: `shd.up@pmajay.gov.in`
   - Password: `SHD_UP@123`

3. **District Agency (Lucknow)** - Use for district-level operations
   - Email: `dhs.lucknow@pmajay.gov.in`
   - Password: `DHS_LKO@123`

4. **Executing Agency (Kolkata)** - Use for project execution view
   - Email: `chcn.kolkata@pmajay.gov.in`
   - Password: `CHCN_KOL@123`

5. **Technical Support (NHSRC)** - Use for advisory role
   - Email: `nhsrc@pmajay.gov.in`
   - Password: `NHSRC@123`

---

## Password Format

All demo passwords follow this pattern:
- Format: `[AgencyCode]@123` or `[Role]@123`
- Example: `SHD_UP@123` for State Health Department - Uttar Pradesh

---

## Security Notes

⚠️ **Important:**
- These are DEMO credentials for testing only
- Never use these credentials in production
- All passwords should be changed in production environment
- Implement proper password policies in production
- Enable multi-factor authentication for production

---

## API Endpoints

### Login:
```
POST /api/auth/login
Body: {
  "email": "shd.up@pmajay.gov.in",
  "password": "SHD_UP@123"
}
```

### Get User Profile:
```
GET /api/auth/me
Headers: {
  "Authorization": "Bearer <token>"
}
```

---

## Testing Scenarios

### Scenario 1: State Agency Login
1. Login with `shd.up@pmajay.gov.in`
2. View projects in Uttar Pradesh
3. Check fund utilization
4. Upload progress reports

### Scenario 2: District Agency Login
1. Login with `dhs.lucknow@pmajay.gov.in`
2. View district-specific projects
3. Update milestone progress
4. Upload documents

### Scenario 3: Central Admin Login
1. Login with `admin@pmajay.gov.in`
2. View all agencies
3. Monitor all projects
4. Generate reports

### Scenario 4: Executing Agency Login
1. Login with `chcn.kolkata@pmajay.gov.in`
2. View assigned projects
3. Report execution status
4. Track resources

---

## User Roles & Permissions

| Role | View Projects | Edit Projects | Manage Agencies | View Reports | System Admin |
|------|--------------|---------------|-----------------|--------------|--------------|
| Central Administrator | ✅ All | ✅ All | ✅ | ✅ All | ✅ |
| State Agency Admin | ✅ State | ✅ State | ❌ | ✅ State | ❌ |
| District Agency Admin | ✅ District | ✅ District | ❌ | ✅ District | ❌ |
| Executing Agency | ✅ Assigned | ✅ Assigned | ❌ | ✅ Assigned | ❌ |
| Technical Support | ✅ All | ❌ | ❌ | ✅ All | ❌ |
| Auditor | ✅ All | ❌ | ❌ | ✅ All | ❌ |

---

## Agency Types

### Implementing Agencies (8):
- State Health Departments
- District Health Societies
- State Rural Health Missions
- District Planning Units

### Executing Agencies (8):
- Community Health Centers
- Primary Health Centers
- Mobile Health Units
- NGO Partners

### Technical Support Agencies (6):
- National Health Systems Resource Centre
- State Technical Support Units
- Training Institutions
- Quality Assurance Bodies

---

## Sample Projects by Agency

### State Health Department - UP:
- PMAGY-UP-2023-001: Rural Health Center Construction
- PMAGY-UP-2023-005: Mobile Medical Unit Program
- GIA-UP-2024-003: Primary Health Center Upgrade

### District Health Society - Lucknow:
- PMAGY-UP-2023-001: Rural Health Center Construction (Implementing)

### State Health Department - Maharashtra:
- GIA-MH-2022-045: District Hospital Equipment Modernization
- PMAGY-MH-2023-002: Rural Diagnostic Center

---

## Support

For issues with demo credentials:
1. Check spelling and case sensitivity
2. Ensure no extra spaces in email/password
3. Try copying credentials directly from this file
4. Clear browser cache and try again
5. Check backend server is running

---

**Last Updated:** December 2024

**Status:** ✅ Demo Credentials Active

---
