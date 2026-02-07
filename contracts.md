# API Contracts & Integration Guide

## Overview
This document outlines the API contracts between the React frontend, Angular admin panel, and Java backend. It serves as a reference for implementing the backend seamlessly.

---

## 1. MOCK DATA STRUCTURE (Currently in `/app/frontend/src/data/mock.js`)

### User Data
```javascript
{
  id: Number,
  fullName: String,
  username: String,
  email: String,
  bio: String,
  profileImageUrl: String,
  contactNumber: String,
  location: String,
  age: Number,
  resumeUrl: String
}
```

### Projects
```javascript
{
  id: Number,
  title: String,
  description: String,
  thumbnailUrl: String,
  liveDemoUrl: String,
  sourceCodeUrl: String,
  clientId: Number (nullable),
  technologies: String[],
  category: String,
  createdAt: String (ISO date)
}
```

### Skills
```javascript
{
  id: Number,
  name: String,
  category: String (Frontend/Backend/Database/DevOps/Cloud),
  proficiencyLevel: Number (0-100),
  iconUrl: String
}
```

### Clients
```javascript
{
  id: Number,
  name: String,
  logoUrl: String,
  websiteUrl: String,
  description: String,
  industry: String,
  projectCount: Number
}
```

### Employment History
```javascript
{
  id: Number,
  companyName: String,
  jobRole: String,
  startDate: String (YYYY-MM-DD),
  endDate: String (YYYY-MM-DD, nullable),
  isCurrent: Boolean,
  description: String,
  responsibilities: String[]
}
```

### Chat Messages
```javascript
{
  id: Number,
  messageContent: String,
  senderType: String (USER/ADMIN/AI),
  timestamp: String (ISO datetime),
  isRead: Boolean,
  sessionId: String (for guests),
  userId: Number (nullable)
}
```

### Certifications
```javascript
{
  id: Number,
  name: String,
  issuer: String,
  date: String (YYYY-MM-DD),
  credentialUrl: String
}
```

---

## 2. API ENDPOINTS TO IMPLEMENT

### Authentication APIs
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/oauth/google` - Google OAuth login
- `POST /api/auth/oauth/github` - GitHub OAuth login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Public APIs (Client-facing)
- `GET /api/users/profile` - Get portfolio owner profile
- `GET /api/projects` - Get all projects (with filters: category, limit)
- `GET /api/projects/{id}` - Get project by ID
- `GET /api/skills` - Get all skills (with filters: category)
- `GET /api/employment` - Get employment history
- `GET /api/clients` - Get all clients
- `GET /api/certifications` - Get all certifications
- `POST /api/contact` - Submit contact form
- `POST /api/chat/messages` - Send chat message
- `GET /api/chat/messages` - Get chat history (with sessionId or userId)

### Analytics APIs
- `GET /api/analytics/usage` - Get API usage statistics
- `GET /api/analytics/request-breakdown` - Get request breakdown by method
- `GET /api/analytics/response-times` - Get response times by endpoint
- `GET /api/analytics/errors` - Get recent errors
- `GET /api/analytics/top-endpoints` - Get most used endpoints

### Admin APIs (Protected - require authentication)
#### Projects Management
- `POST /api/admin/projects` - Create project
- `PUT /api/admin/projects/{id}` - Update project
- `DELETE /api/admin/projects/{id}` - Delete project

#### Skills Management
- `POST /api/admin/skills` - Create skill
- `PUT /api/admin/skills/{id}` - Update skill
- `DELETE /api/admin/skills/{id}` - Delete skill

#### Employment Management
- `POST /api/admin/employment` - Create employment entry
- `PUT /api/admin/employment/{id}` - Update employment entry
- `DELETE /api/admin/employment/{id}` - Delete employment entry

#### Clients Management
- `POST /api/admin/clients` - Create client
- `PUT /api/admin/clients/{id}` - Update client
- `DELETE /api/admin/clients/{id}` - Delete client

#### Certifications Management
- `POST /api/admin/certifications` - Create certification
- `PUT /api/admin/certifications/{id}` - Update certification
- `DELETE /api/admin/certifications/{id}` - Delete certification

#### UI Settings
- `GET /api/admin/ui-settings` - Get UI settings
- `PUT /api/admin/ui-settings` - Update UI settings

#### Activity Monitoring
- `GET /api/admin/logs` - Get system logs (with filters: date, module, status)
- `GET /api/admin/system-health` - Get system health metrics
- `GET /api/admin/alerts` - Get system alerts
- `DELETE /api/admin/logs` - Clear logs

---

## 3. FRONTEND INTEGRATION POINTS

### Files that need API integration:

#### `/app/frontend/src/pages/Home.jsx`
- Replace `mockUser`, `mockProjects`, `mockSkills` with API calls
- API: `GET /api/users/profile`, `GET /api/projects?limit=3`, `GET /api/skills?limit=8`

#### `/app/frontend/src/pages/About.jsx`
- Replace `mockUser`, `mockSkills` with API calls
- API: `GET /api/users/profile`, `GET /api/skills?proficiencyLevel>=85`

#### `/app/frontend/src/pages/Skills.jsx`
- Replace `mockSkills`, `mockSkillTrends`, `mockCertifications`, `mockProjects` with API calls
- API: `GET /api/skills`, `GET /api/certifications`, `GET /api/projects`

#### `/app/frontend/src/pages/Projects.jsx`
- Replace `mockProjects`, `mockClients`, `mockEmployment` with API calls
- API: `GET /api/projects`, `GET /api/clients`, `GET /api/employment`

#### `/app/frontend/src/pages/Chat.jsx`
- Replace `mockChatMessages`, `mockUser` with API calls and WebSocket/polling
- API: `GET /api/chat/messages`, `POST /api/chat/messages`, `GET /api/users/profile`
- Integrate Gemini AI API for AI responses

#### `/app/frontend/src/pages/Contact.jsx`
- Replace mock form submission with API call
- API: `POST /api/contact` with form data

#### `/app/frontend/src/pages/Analytics.jsx`
- Replace `mockAnalytics` with real API calls
- API: `GET /api/analytics/usage`, `GET /api/analytics/request-breakdown`, etc.

---

## 4. ANGULAR ADMIN PANEL SETUP

### Location: `/app/admin` (to be created)

### Pages to build:
1. **Login Page** - OAuth (Google, GitHub) + email/password
2. **Dashboard** - Overview with stats, quick actions
3. **Skills Management** - CRUD operations for skills
4. **Employment Management** - CRUD operations for employment history
5. **Projects Management** - CRUD operations for projects
6. **Clients Management** - CRUD operations for clients
7. **UI Settings** - Customize theme, layout, navbar, sidebar, footer
8. **Activity Monitoring** - System logs, user actions, API activity
9. **System Health** - Real-time monitoring, alerts

### Angular Components Needed:
- `login.component.ts` - Login with OAuth and credentials
- `dashboard.component.ts` - Main dashboard
- `skills.component.ts` - Skills management
- `employment.component.ts` - Employment management
- `projects.component.ts` - Projects management
- `clients.component.ts` - Clients management
- `ui-settings.component.ts` - UI customization
- `activity-logs.component.ts` - Activity monitoring
- `system-health.component.ts` - System health monitoring

### Angular Services:
- `auth.service.ts` - Authentication and authorization
- `api.service.ts` - Generic API service
- `projects.service.ts` - Projects CRUD
- `skills.service.ts` - Skills CRUD
- `employment.service.ts` - Employment CRUD
- `clients.service.ts` - Clients CRUD
- `analytics.service.ts` - Analytics data

---

## 5. AUTHENTICATION FLOW

### OAuth (Google/GitHub):
1. Frontend redirects to `/api/auth/oauth/google` or `/api/auth/oauth/github`
2. Backend handles OAuth flow with provider
3. Backend creates/updates user record
4. Backend generates JWT token
5. Backend redirects to frontend with token
6. Frontend stores token in localStorage/sessionStorage
7. Frontend includes token in Authorization header for protected requests

### JWT Structure:
```json
{
  "userId": 1,
  "username": "admin",
  "email": "admin@portfolio.com",
  "roles": ["ROLE_ADMIN"],
  "exp": 1234567890
}
```

---

## 6. DATABASE SCHEMA (MySQL)

### Tables to create:
- `users` - User accounts (admin)
- `roles` - User roles
- `user_roles` - Many-to-many relationship
- `projects` - Portfolio projects
- `clients` - Clients
- `skills` - Technical skills
- `past_employment` - Employment history
- `certifications` - Certifications
- `chat_messages` - Chat messages
- `ui_settings` - UI customization settings
- `activity_logs` - System activity logs
- `api_analytics` - API usage analytics

---

## 7. GEMINI AI INTEGRATION

### For Chat Feature:
- When user sends message with `senderType: "USER"`
- Backend should call Gemini API if no admin is online
- Generate AI response based on portfolio context
- Save AI response with `senderType: "AI"`
- Return response to frontend

### Gemini API Call (Java):
```java
// Use Google Gemini API
// Provide context: user profile, projects, skills, employment
// Generate conversational response
```

---

## 8. REAL-TIME ANALYTICS IMPLEMENTATION

### Middleware/Interceptor:
Create a middleware to track all API requests:
- Log request timestamp, endpoint, method, status code, response time
- Store in `api_analytics` table
- Calculate aggregate statistics for dashboard

### Metrics to track:
- Total requests (by day/week/month)
- Success rate
- Error count and types
- Average response time by endpoint
- Most used endpoints
- Request breakdown by method (GET/POST/PUT/DELETE)

---

## 9. NEXT STEPS FOR BACKEND DEVELOPMENT

1. **Setup Java Spring Boot project** with dependencies:
   - Spring Web
   - Spring Security
   - Spring Data JPA
   - MySQL Driver
   - JWT library
   - OAuth2 client
   - Google Gemini SDK

2. **Create database schema** based on ERD in documentation

3. **Implement authentication** with JWT and OAuth2

4. **Create REST controllers** for all API endpoints

5. **Implement CRUD services** for each entity

6. **Add analytics middleware** to track API usage

7. **Integrate Gemini AI** for chat responses

8. **Setup CORS** to allow React and Angular frontends

9. **Add validation** and error handling

10. **Write unit tests** (minimum 60% coverage as per requirements)

---

## 10. FRONTEND-BACKEND INTEGRATION CHECKLIST

### React Client Side:
- [ ] Create API service file (`/app/frontend/src/services/api.js`)
- [ ] Replace mock data imports with API calls
- [ ] Handle loading states
- [ ] Handle error states
- [ ] Add authentication context if needed
- [ ] Test all pages with real API

### Angular Admin Side:
- [ ] Setup Angular project at `/app/admin`
- [ ] Configure routing
- [ ] Create authentication guard
- [ ] Implement all CRUD pages
- [ ] Connect to backend APIs
- [ ] Add error handling and notifications
- [ ] Test all admin functionality

---

## 11. ENVIRONMENT VARIABLES

### Backend (.env):
```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=portfolio_db
DB_USER=root
DB_PASSWORD=yourpassword

JWT_SECRET=your_jwt_secret_key
JWT_EXPIRATION=86400000

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

GEMINI_API_KEY=your_gemini_api_key

FRONTEND_URL=http://localhost:3000
ADMIN_URL=http://localhost:4200
```

### Frontend (.env):
```
REACT_APP_BACKEND_URL=http://localhost:8080
```

### Angular Admin (.env):
```
NG_APP_BACKEND_URL=http://localhost:8080
```

---

## 12. TESTING STRATEGY

### Backend Tests:
- Unit tests for services (Mockito)
- Integration tests for controllers
- Security tests for authentication
- API endpoint tests

### Frontend Tests:
- Component tests
- Integration tests
- E2E tests for critical flows

---

## SUMMARY

This contracts document provides a complete blueprint for:
1. **Current State**: React frontend with mock data (fully functional)
2. **Next Steps**: Java backend implementation with all APIs
3. **Future**: Angular admin panel for content management
4. **Integration**: Clear API contracts for seamless connection

The mock data structure directly maps to the API response format, making backend integration straightforward. Once the Java backend is ready, simply replace the mock imports with API service calls.
