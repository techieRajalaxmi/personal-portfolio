# Portfolio Platform - Full Stack Application

A comprehensive portfolio platform with admin management system, built with React (client), Angular (admin), and Java Spring Boot (backend).

## Technology Stack

### 2.1 Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT Authentication
- Maven
- PostgreSQL / MySQL

### 2.2 Frontend – Client (Portfolio)
- React
- TypeScript
- Tailwind CSS
- Bootstrap
- Framer Motion
- Chart.js / Recharts

### 2.3 Frontend – Admin Panel
- Angular
- TypeScript
- Bootstrap
- Chart.js

## 🎯 Project Overview

This is a **production-ready portfolio platform** featuring:
- **Client-Side Portfolio**: Showcase projects, skills, experience, and interact with visitors
- **Admin Panel**: Complete content management system with analytics
- **Real-Time Chat**: AI-powered (Gemini) + live admin chat
- **Analytics Dashboard**: Monitor API usage, performance, and visitor interactions
- **OAuth Authentication**: Google & GitHub login integration

---

## 📂 Project Structure

```
/app/
├── frontend/              # React Client (Port 3000)
│   ├── src/
│   │   ├── components/    # Header, Footer
│   │   ├── pages/         # Home, About, Skills, Projects, Chat, Contact, Analytics
│   │   ├── data/          # mock.js (temporary mock data)
│   │   └── App.js
│   └── package.json
│
├── admin/                 # Angular Admin Panel (Port 4200) - TO BE CREATED
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/      # Services, Guards, Interceptors
│   │   │   ├── pages/     # Login, Dashboard, CRUD pages
│   │   │   └── shared/    # Reusable components
│   │   └── environments/
│   └── package.json
│
├── backend/               # Java Spring Boot API (Port 8080) - TO BE IMPLEMENTED
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   ├── controllers/
│   │   │   │   ├── services/
│   │   │   │   ├── models/
│   │   │   │   ├── repositories/
│   │   │   │   └── config/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml / build.gradle
│
├── contracts.md           # API contracts & integration guide
├── ANGULAR_SETUP.md       # Angular admin panel setup guide
└── README.md             # This file
```

---

## 🚀 Current Status

### ✅ COMPLETED - React Client Frontend

All **7 client-side pages** are fully implemented with mock data:

1. **Home Page** - Hero section, featured projects, skills preview, CTA
2. **About Page** - Profile, background, specializations, core technologies
3. **Skills Page** - Skills dashboard, proficiency levels, trends, certifications
4. **Projects Page** - Project showcase, clients, work timeline, filters
5. **Chat Page** - AI chatbot interface (Gemini - mocked), live chat UI
6. **Contact Page** - Contact form with validation, social links
7. **Analytics Page** - API usage, request breakdown, response times, errors

**Features:**
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Clean, professional UI with modern aesthetics
- ✅ Smooth animations and transitions
- ✅ Category filters and pagination
- ✅ Mock data structure matching backend schema
- ✅ Ready for backend integration

**Access:** http://localhost:3000

---

## 📋 TO DO - Backend & Admin

### 🔨 Java Spring Boot Backend (Your Implementation)

**Tech Stack:**
- Java 11+
- Spring Boot
- Spring Security (JWT + OAuth2)
- Spring Data JPA
- MySQL Database
- Google Gemini API (for AI chat)

**Required Implementation:**
- [ ] Database schema creation (MySQL)
- [ ] Authentication (JWT + OAuth: Google, GitHub)
- [ ] REST API endpoints (see `contracts.md`)
- [ ] CRUD operations for all entities
- [ ] Gemini AI integration for chat
- [ ] API analytics middleware
- [ ] Real-time monitoring
- [ ] Unit tests (60%+ coverage)

**Reference Files:**
- `/app/contracts.md` - Complete API contracts and data schemas
- `/app/frontend/src/data/mock.js` - Data structure examples

---

### 🔨 Angular Admin Panel (Your Implementation)

**Tech Stack:**
- Angular 15+
- Angular Material
- TypeScript
- Bootstrap
- Chart.js

**Required Pages:**
- [ ] Login (OAuth + credentials)
- [ ] Dashboard (overview & stats)
- [ ] Skills Management (CRUD)
- [ ] Employment Management (CRUD)
- [ ] Projects Management (CRUD)
- [ ] Clients Management (CRUD)
- [ ] UI Settings (theme, layout customization)
- [ ] Activity Monitoring (logs, user actions)
- [ ] System Health (real-time monitoring, alerts)

**Reference Files:**
- `/app/ANGULAR_SETUP.md` - Complete setup guide
- `/app/contracts.md` - API integration details

---

## 🛠️ Tech Stack

### Frontend (Client - React)
- **React 19** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Axios** - HTTP client
- **Shadcn/ui** - UI components

### Frontend (Admin - Angular)
- **Angular 15+** - Framework
- **Angular Material** - UI components
- **TypeScript** - Type safety
- **RxJS** - Reactive programming
- **Chart.js** - Data visualization

### Backend (Java - TO BE IMPLEMENTED)
- **Java 11+** & **Spring Boot**
- **Spring Security** - Authentication & authorization
- **Spring Data JPA** - ORM
- **MySQL** - Database
- **JWT** - Token-based auth
- **OAuth2** - Social login
- **Gemini API** - AI chat responses

---

## 📦 Installation & Setup

### 1. Frontend (React) - Already Running ✅
```bash
cd /app/frontend
yarn install
yarn start
# Access at: http://localhost:3000
```

### 2. Backend (Java) - TO BE IMPLEMENTED
```bash
cd /app/backend
# Create Spring Boot project
# Configure application.properties
# Run: mvn spring-boot:run or ./gradlew bootRun
# Access at: http://localhost:8080
```

### 3. Admin Panel (Angular) - TO BE IMPLEMENTED
```bash
cd /app
ng new admin --routing --style=css
cd admin
npm install
ng serve --host 0.0.0.0 --port 4200
# Access at: http://localhost:4200
```

---

## 🔐 Environment Variables

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=http://localhost:8080
```

### Backend (.env)
```env
# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=portfolio_db
DB_USER=root
DB_PASSWORD=yourpassword

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRATION=86400000

# OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Gemini AI
GEMINI_API_KEY=your_gemini_api_key

# CORS
FRONTEND_URL=http://localhost:3000
ADMIN_URL=http://localhost:4200
```

### Angular Admin (.env)
```env
NG_APP_BACKEND_URL=http://localhost:8080
```

---

## 🗄️ Database Schema

### Core Tables (MySQL)
- `users` - Admin users
- `roles` - User roles (ROLE_ADMIN, ROLE_USER)
- `user_roles` - Many-to-many relationship
- `projects` - Portfolio projects
- `clients` - Client companies
- `skills` - Technical skills
- `past_employment` - Employment history
- `certifications` - Professional certifications
- `chat_messages` - Chat conversation history
- `ui_settings` - UI customization settings
- `activity_logs` - System activity logs
- `api_analytics` - API usage analytics

**Reference:** See detailed schema in `/app/contracts.md`

---

## 📡 API Endpoints

### Public Endpoints
- `GET /api/users/profile` - Portfolio owner profile
- `GET /api/projects` - All projects
- `GET /api/skills` - All skills
- `GET /api/employment` - Employment history
- `GET /api/clients` - All clients
- `GET /api/certifications` - All certifications
- `POST /api/contact` - Contact form submission
- `POST /api/chat/messages` - Send chat message
- `GET /api/chat/messages` - Chat history

### Admin Endpoints (Protected)
- `POST /api/auth/login` - Login
- `POST /api/auth/oauth/{provider}` - OAuth login
- `GET /api/admin/stats` - Dashboard statistics
- CRUD endpoints for: projects, skills, employment, clients, certifications
- `GET /api/admin/logs` - Activity logs
- `GET /api/admin/system-health` - System health metrics
- `GET /api/analytics/*` - Analytics endpoints

**Complete API Documentation:** See `/app/contracts.md`

---

## 🔄 Integration Workflow

### Step 1: Replace Mock Data with API Calls
Once backend is ready, update React frontend:

```javascript
// Before (mock data)
import { mockProjects } from '../data/mock';

// After (API call)
import axios from 'axios';
const response = await axios.get(`${BACKEND_URL}/api/projects`);
const projects = response.data;
```

### Step 2: Connect Angular Admin
- Implement auth service with JWT
- Create CRUD pages for each entity
- Connect to backend APIs
- Add error handling and notifications

### Step 3: Implement Real-Time Features
- WebSocket for live chat
- Polling or Server-Sent Events for real-time analytics
- Push notifications for admin alerts

---

## 🧪 Testing

### Frontend (React)
```bash
cd /app/frontend
yarn test
```

### Admin (Angular)
```bash
cd /app/admin
ng test
```

### Backend (Java)
```bash
cd /app/backend
mvn test
# Target: 60%+ code coverage (JaCoCo report)
```

---

## 📊 Features Overview

### Client-Side Features
✅ Responsive portfolio showcase
✅ Project filtering and categorization
✅ Skills dashboard with proficiency levels
✅ Interactive chat interface
✅ Contact form with validation
✅ API analytics visualization
✅ Employment timeline
✅ Client logos showcase
✅ Certifications display

### Admin Features (To Be Implemented)
- [ ] Secure authentication (JWT + OAuth)
- [ ] Dashboard with key metrics
- [ ] Complete CRUD for all entities
- [ ] UI customization (theme, layout)
- [ ] Activity monitoring and logs
- [ ] System health monitoring
- [ ] Real-time analytics
- [ ] Chat management (view/respond)
- [ ] Role-based access control

### Backend Features (To Be Implemented)
- [ ] RESTful API architecture
- [ ] JWT authentication
- [ ] OAuth2 integration (Google, GitHub)
- [ ] MySQL database with JPA
- [ ] Gemini AI chat integration
- [ ] API request logging
- [ ] Analytics data aggregation
- [ ] Error handling and validation
- [ ] CORS configuration
- [ ] Unit and integration tests

---

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **OAuth2**: Social login (Google, GitHub)
- **RBAC**: Role-based access control
- **Password Hashing**: Bcrypt
- **CORS**: Cross-origin resource sharing
- **Input Validation**: Backend validation
- **SQL Injection Prevention**: Parameterized queries
- **XSS Protection**: Input sanitization

---

## 🎨 Design Principles

### Visual Design
- Clean, professional aesthetic
- Modern tech-focused styling
- Consistent color scheme (black, gray, white)
- Proper spacing and hierarchy
- Responsive layouts (mobile-first)

### UX Principles
- Intuitive navigation
- Fast loading times
- Clear call-to-actions
- Smooth transitions
- Accessible design (WCAG)

### Code Quality
- Component-based architecture
- Separation of concerns
- DRY (Don't Repeat Yourself)
- Clean code practices
- Comprehensive comments

---

## 📈 Performance Optimization

- **Frontend**: Code splitting, lazy loading, image optimization
- **Backend**: Database indexing, caching (Redis), pagination
- **API**: Rate limiting, response compression
- **Monitoring**: Real-time performance tracking

---

## 🚢 Deployment

### Frontend (React)
```bash
cd /app/frontend
yarn build
# Deploy build/ folder to hosting (Vercel, Netlify, etc.)
```

### Admin (Angular)
```bash
cd /app/admin
ng build --configuration production
# Deploy dist/ folder to hosting
```

### Backend (Java)
```bash
cd /app/backend
mvn clean package
# Deploy JAR to server (AWS, Azure, etc.)
```

---

## 📝 Documentation

- **API Contracts**: `/app/contracts.md`
- **Angular Setup**: `/app/ANGULAR_SETUP.md`
- **Backend Setup**: TO BE CREATED
- **Deployment Guide**: TO BE CREATED

---

## 🤝 Contributing

This is a learning project following Agile Scrum methodology with 6 sprints:
1. Sprint 1: Project setup, authentication
2. Sprint 2: Core entities (projects, skills)
3. Sprint 3: Admin CRUD operations
4. Sprint 4: Chat & AI integration
5. Sprint 5: Analytics & monitoring
6. Sprint 6: Testing, documentation, deployment

---

## 📄 License

Private portfolio project - All rights reserved

---

## 👨‍💻 Author

**John Anderson** (Portfolio Owner - Mock Data)
- Email: john.anderson@portfolio.com
- GitHub: [@johndev](https://github.com)
- LinkedIn: [John Anderson](https://linkedin.com)

---

## 🆘 Support

For questions about:
- **Frontend (React)**: Check component files and mock data
- **Backend Integration**: See `/app/contracts.md`
- **Admin Setup**: See `/app/ANGULAR_SETUP.md`

---

## ✅ Current Milestone

**Phase 1: Frontend Complete** ✅
- All 7 client-side pages implemented
- Mock data structure defined
- Ready for backend integration

**Next Phase: Backend Development** 🔨
- Implement Java Spring Boot API
- Create MySQL database
- Integrate OAuth & JWT
- Connect Gemini AI

**Final Phase: Admin Panel** 🎯
- Setup Angular project
- Implement admin pages
- Connect to backend APIs
- Deploy full application

---

## 📞 Contact

For technical inquiries or collaboration:
- **Email**: john.anderson@portfolio.com
- **Chat**: Available on portfolio website (once AI integrated)

---

**Built with ❤️ using React, Angular, Java Spring Boot, and MySQL**
