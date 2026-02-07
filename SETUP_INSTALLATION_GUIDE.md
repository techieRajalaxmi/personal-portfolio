# Portfolio Platform - 2026 Installation & Setup Guide

Complete step-by-step guide to set up and run all three applications locally.

## Prerequisites

Ensure you have the following installed:

- **Node.js**: 20.0.0 or higher ([Download](https://nodejs.org))
- **Java**: JDK 21 LTS ([Download](https://www.oracle.com/java/technologies/javase/jdk21-archive-downloads.html))
- **Docker**: Latest version ([Download](https://www.docker.com/products/docker-desktop)) - optional but recommended
- **Git**: Latest version

### Verify Installations

```bash
node --version      # Should be v20.0.0 or higher
npm --version       # Should be 10.0.0 or higher
java -version       # Should be 21 or higher
docker --version    # Optional - for containerized setup
```

---

## Quick Start (Recommended)

### Using Docker Compose (Easiest)

```bash
# Navigate to project root
cd /path/to/Personal-Portfolios-Dev

# Build and start all services
docker-compose up --build

# Services will be available at:
# Frontend: http://localhost:3000
# Admin Panel: http://localhost:4200
# Backend API: http://localhost:8080
# API Docs: http://localhost:8080/api/docs

# To stop services
docker-compose down

# To stop and remove volumes
docker-compose down -v
```

---

## Manual Installation (Step by Step)

### 1. Frontend Setup (React + Vite)

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and update API_BASE_URL if needed
# VITE_API_BASE_URL=http://localhost:8080

# Start development server
npm run dev

# Browser will open at http://localhost:3000
```

**Available Scripts:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix linting issues
- `npm run type-check` - Run TypeScript checks
- `npm run format` - Format code with Prettier

---

### 2. Admin Panel Setup (Angular 20)

```bash
cd admin

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and update API configuration if needed
# NG_APP_API_BASE_URL=http://localhost:8080/api

# Start development server
npm start

# Browser will open at http://localhost:4200
```

**Available Scripts:**
- `npm start` - Start dev server with auto-open
- `npm run build:prod` - Build for production
- `npm test` - Run unit tests
- `npm run test:ci` - CI test with coverage
- `npm run lint` - Run linting
- `npm run format` - Format code

---

### 3. Backend Setup (Spring Boot 3.4 + Java 21)

#### Database Setup (MySQL)

```bash
# Using Docker (Recommended)
docker run --name portfolio-mysql -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=portfolio -p 3306:3306 -d mysql:8.0

# Or install MySQL locally and create database
mysql -u root -p
> CREATE DATABASE portfolio;
> CREATE USER 'portfolio_user'@'localhost' IDENTIFIED BY 'portfolio_password';
> GRANT ALL PRIVILEGES ON portfolio.* TO 'portfolio_user'@'localhost';
> FLUSH PRIVILEGES;
```

#### Java Backend

```bash
cd backend

# Copy and update configuration
cp application.properties.example src/main/resources/application-dev.properties

# Edit properties file with your database credentials
# spring.datasource.url=jdbc:mysql://localhost:3306/portfolio
# spring.datasource.username=root
# spring.datasource.password=root

# Build the project
mvn clean package

# Run the application
mvn spring-boot:run

# Or run the JAR directly
java -Dspring.profiles.active=dev -jar target/portfolio-backend-2.0.0.jar
```

**Available Maven Commands:**
- `mvn clean` - Clean build artifacts
- `mvn package` - Build JAR
- `mvn spring-boot:run` - Run application
- `mvn test` - Run tests
- `mvn verify` - Run integration tests

**API Endpoints:**
- Health: http://localhost:8080/health
- API Docs: http://localhost:8080/api/docs
- OpenAPI: http://localhost:8080/api/openapi.json

---

## Services & Ports

| Service | Port | URL | Command |
|---------|------|-----|---------|
| React Frontend | 3000 | http://localhost:3000 | `npm run dev` |
| Angular Admin | 4200 | http://localhost:4200 | `npm start` |
| Spring Boot API | 8080 | http://localhost:8080 | `mvn spring-boot:run` |
| MySQL Database | 3306 | localhost:3306 | Docker/Local |
| MongoDB | 27017 | localhost:27017 | Docker |
| Redis Cache | 6379 | localhost:6379 | Docker |

---

## Environment Variables

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:8080
VITE_APP_NAME=Portfolio Platform
VITE_APP_VERSION=1.0.0
VITE_ENVIRONMENT=development
```

### Admin (.env)
```
NG_APP_ENVIRONMENT=development
NG_APP_API_BASE_URL=http://localhost:8080/api
NG_APP_API_TIMEOUT=30000
NG_APP_ENABLE_LOGGING=true
```

### Backend (application-dev.properties)
See `backend/application.properties.example` for complete list

---

## Development Workflow

### 1. Start All Services Individually

**Terminal 1 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 2 - Admin:**
```bash
cd admin
npm start
```

**Terminal 3 - Java Backend:**
```bash
cd backend
mvn spring-boot:run
```

**Terminal 4 - Database & Cache (Docker):**
```bash
docker-compose up -d mysql mongodb redis
```

### 2. Or Use Docker Compose

```bash
docker-compose up
```

---

## Troubleshooting

### Port Already in Use

```bash
# Find process using port
# On macOS/Linux:
lsof -i :3000  # Replace 3000 with the port

# Kill the process
kill -9 <PID>

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### npm Install Issues

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and lock file
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Maven Build Issues

```bash
# Clear Maven cache
mvn clean

# Update dependencies
mvn dependency:resolve

# Rebuild
mvn clean package
```

### Database Connection Issues

```bash
# Test MySQL connection
mysql -u root -p -h localhost

# Test MongoDB connection
mongosh mongodb://localhost:27017

# Test Redis connection
redis-cli ping
```

---

## Testing

### Frontend Tests
```bash
cd frontend
npm test
```

### Admin Tests
```bash
cd admin
npm test
npm run test:ci
```

### Backend Java Tests
```bash
cd backend
mvn test
mvn verify  # Includes integration tests
```

---

## Production Build

### Frontend
```bash
cd frontend
npm run build
# Output: dist/
```

### Admin
```bash
cd admin
npm run build:prod
# Output: dist/admin/
```

### Backend Java
```bash
cd backend
mvn clean package -DskipTests
# Output: target/portfolio-backend-2.0.0.jar
```

---

## Docker Deployment

### Build Docker Images

```bash
# Build all images
docker-compose build

# Build specific image
docker-compose build frontend
docker-compose build admin
docker-compose build backend
```

### Push to Registry

```bash
# Tag images
docker tag portfolio-frontend:latest your-registry/portfolio-frontend:latest

# Push to registry
docker push your-registry/portfolio-frontend:latest
```

### Run in Production

```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

---

## Useful Commands

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/your-feature

# Commit changes
git add .
git commit -m "feat: your feature description"

# Push to remote
git push origin feature/your-feature

# Create pull request on GitHub
```

### IDE Configuration

#### VS Code Extensions Recommended
- ES7+ React/Redux/React-Native snippets
- Angular Language Service
- Spring Boot Extension Pack
- Prettier - Code formatter
- ESLint

#### IntelliJ IDEA
- Spring Boot plugin
- Angular plugin

---

## Performance Optimization

### Frontend
- Run `npm run build` for production
- Use Vite's preview mode
- Enable gzip compression

### Admin
- Build with `npm run build:prod`
- Use production build in nginx

### Backend
- Use production database
- Enable caching (Redis)
- Configure connection pooling
- Enable compression

---

## Monitoring & Logs

### Frontend Logs
```bash
# Check browser console
# DevTools → Console
```

### Admin Logs
```bash
# Check browser console
# DevTools → Console
```

### Backend Java Logs
```bash
# Check console output
# Or logs directory if configured
tail -f logs/application.log
```

---

## Next Steps

1. ✅ Install all dependencies
2. ✅ Configure environment variables
3. ✅ Start all services
4. ✅ Access applications
5. ✅ Run tests
6. 📝 Read API documentation
7. 🚀 Deploy to staging
8. 🎉 Deploy to production

---

## Support & Documentation

- [React 19 Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Angular 20 Docs](https://angular.io)
- [Spring Boot 3.4 Docs](https://spring.io/projects/spring-boot)
- [Docker Docs](https://docs.docker.com)

---

## Version Info

- Created: February 2026
- Updated: February 2026
- Node.js: 20.0.0+
- Java: 21 LTS
- npm: 10.0.0+
