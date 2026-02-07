# Testing Guide

## Backend (JUnit + Mockito + JaCoCo)
```bash
cd backend
mvn test
```

### Coverage Report
```bash
cd backend
mvn test
```
JaCoCo report will be generated in:
- `backend/target/site/jacoco/index.html`

## Frontend
```bash
cd frontend
npm run build
```

## Admin
```bash
cd admin
npm run build:prod
```

---
Minimum recommended coverage: 60%.
