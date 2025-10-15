# PM-AJAY CONNECT - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-token>
```

---

## 📌 Authentication Endpoints

### POST /auth/login
Login to the system

**Request Body:**
```json
{
  "username": "central_admin",
  "password": "Admin@123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "username": "central_admin",
      "email": "admin@mosje.gov.in",
      "full_name": "Central Administrator",
      "role": "Central Administrator",
      "permissions": {...}
    },
    "token": "jwt-token",
    "refreshToken": "refresh-token"
  }
}
```

### GET /auth/me
Get current user profile (Protected)

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user_id": "uuid",
    "username": "central_admin",
    "email": "admin@mosje.gov.in",
    "full_name": "Central Administrator",
    "role_name": "Central Administrator",
    "permissions": {...}
  }
}
```

---

## 🏢 Agency Endpoints

### GET /agencies
Get all agencies with filters (Protected)

**Query Parameters:**
- `state` - Filter by state
- `district` - Filter by district
- `agency_type` - Filter by type (Implementing, Executing, NGO, etc.)
- `is_active` - Filter by status (true/false)
- `search` - Search by name
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "agency_id": "uuid",
      "agency_name": "Sample Agency",
      "agency_type": "Implementing",
      "state": "Uttar Pradesh",
      "district": "Lucknow",
      "contact_person": "John Doe",
      "contact_email": "john@agency.gov.in",
      "is_active": true
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

### GET /agencies/:id
Get single agency details (Protected)

### POST /agencies
Create new agency (Admin/State Officer only)

**Request Body:**
```json
{
  "agency_name": "New Agency",
  "agency_type": "Implementing",
  "state": "Maharashtra",
  "district": "Mumbai",
  "contact_person": "Jane Doe",
  "contact_email": "jane@agency.gov.in",
  "contact_phone": "9876543210"
}
```

### PUT /agencies/:id
Update agency (Admin/State Officer only)

### DELETE /agencies/:id
Deactivate agency (Admin only)

---

## 📁 Project Endpoints

### GET /projects
Get all projects with filters (Protected)

**Query Parameters:**
- `status` - Filter by status (Draft, Submitted, Approved, etc.)
- `component_id` - Filter by component
- `state` - Filter by state
- `district` - Filter by district
- `search` - Search by name or code
- `page` - Page number
- `limit` - Items per page

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "project_id": "uuid",
      "project_name": "Adarsh Gram Development",
      "project_code": "AGY-UP-2024-001",
      "component_name": "Adarsh Gram Yojana",
      "state": "Uttar Pradesh",
      "status": "In Progress",
      "progress_percentage": 45.5,
      "project_cost": 15000000.00
    }
  ],
  "pagination": {...}
}
```

### GET /projects/:id
Get project details with milestones, fund flows, and documents

### POST /projects
Create new project (District Officer+)

**Request Body:**
```json
{
  "project_name": "New Project",
  "project_code": "AGY-UP-2024-002",
  "component_id": 1,
  "implementing_agency_id": "uuid",
  "executing_agency_id": "uuid",
  "state": "Uttar Pradesh",
  "district": "Lucknow",
  "project_cost": 10000000.00,
  "central_share": 8000000.00,
  "state_share": 2000000.00,
  "beneficiary_count": 500,
  "start_date": "2024-01-01",
  "expected_completion_date": "2025-12-31"
}
```

### PUT /projects/:id/status
Update project status

**Request Body:**
```json
{
  "status": "Approved",
  "remarks": "Project approved for implementation"
}
```

### PUT /projects/:id/progress
Update project progress

**Request Body:**
```json
{
  "progress_percentage": 75.5
}
```

---

## 💰 Fund Flow Endpoints

### GET /fund-flows
Get fund flow records with filters

**Query Parameters:**
- `project_id` - Filter by project
- `status` - Filter by status
- `transaction_type` - Sanction, Release, Utilization, Refund

### POST /fund-flows
Create new fund flow entry

**Request Body:**
```json
{
  "project_id": "uuid",
  "transaction_id": "TXN-2024-001",
  "amount": 5000000.00,
  "transaction_type": "Release",
  "from_entity": "Central Ministry",
  "to_entity": "State Agency",
  "release_date": "2024-01-15",
  "pfms_reference": "PFMS-REF-123",
  "utr_number": "UTR123456"
}
```

### GET /fund-flows/stats/summary
Get fund flow statistics

---

## 📊 Dashboard Endpoints

### GET /dashboard/overview
Get comprehensive dashboard data (Protected)

**Response:**
```json
{
  "success": true,
  "data": {
    "projectStats": {
      "total_projects": 150,
      "approved_projects": 120,
      "ongoing_projects": 80,
      "completed_projects": 40,
      "avg_progress": 65.5
    },
    "fundStats": {
      "total_sanctioned": 500000000.00,
      "total_released": 450000000.00,
      "total_utilized": 400000000.00
    },
    "componentStats": [...],
    "stateDistribution": [...],
    "recentProjects": [...]
  }
}
```

### GET /dashboard/charts/status-distribution
Get project status distribution

### GET /dashboard/charts/monthly-progress
Get monthly project trends

### GET /dashboard/alerts
Get system alerts and notifications

---

## 💬 Communication Endpoints

### GET /communication
Get user messages

**Query Parameters:**
- `is_read` - Filter by read status
- `message_type` - Message, Query, Alert, etc.

### POST /communication
Send a message

**Request Body:**
```json
{
  "to_user_id": "uuid",
  "project_id": "uuid",
  "subject": "Project Update Required",
  "message": "Please update the project progress.",
  "message_type": "Message",
  "priority": "Normal"
}
```

### PUT /communication/:id/read
Mark message as read

---

## 👥 User Management Endpoints

### GET /users
Get all users (Admin only)

**Query Parameters:**
- `role_id` - Filter by role
- `state` - Filter by state
- `is_active` - Filter by status

### PUT /users/:id/activate
Activate or deactivate user (Admin only)

**Request Body:**
```json
{
  "is_active": true
}
```

---

## 📝 Audit Log Endpoints

### GET /audit
Get audit logs (Admin/Auditor only)

**Query Parameters:**
- `table_name` - Filter by table
- `action` - CREATE, UPDATE, DELETE, LOGIN, etc.
- `user_id` - Filter by user
- `start_date` - Filter by date range
- `end_date` - Filter by date range

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "audit_id": "uuid",
      "table_name": "projects",
      "record_id": "uuid",
      "action": "UPDATE",
      "user_name": "John Doe",
      "description": "Project status updated",
      "timestamp": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### GET /audit/stats
Get audit statistics

---

## 🚨 Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "field_name",
      "message": "Specific error message"
    }
  ]
}
```

### Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (not logged in)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate entry)
- `500` - Internal Server Error

---

## 🔐 Role-Based Access

| Endpoint | Central Admin | State Officer | District Officer | Agency User | Auditor |
|----------|---------------|---------------|------------------|-------------|---------|
| Create Agency | ✅ | ✅ | ❌ | ❌ | ❌ |
| View All Projects | ✅ | State Only | District Only | Own Only | ✅ |
| Approve Projects | ✅ | ✅ | ❌ | ❌ | ❌ |
| Create Projects | ✅ | ✅ | ✅ | ❌ | ❌ |
| Update Progress | ✅ | ✅ | ✅ | ✅ | ❌ |
| View Audit Logs | ✅ | ❌ | ❌ | ❌ | ✅ |
| Manage Users | ✅ | ❌ | ❌ | ❌ | ❌ |

---

## 📞 Support

For API support, contact: dev@pmajay-connect.gov.in
