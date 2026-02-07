# API Documentation

## Base URLs
- Backend API: `http://localhost:8080`
- Frontend (Vite): `http://localhost:3000`
- Admin (Angular): `http://localhost:4200`

## Authentication
- `POST /api/auth/login`
- `POST /api/auth/register`
- JWT in `Authorization: Bearer <token>`

## Portfolio Modules
### Projects
- `GET /api/projects`
- `GET /api/projects/{id}`
- `POST /api/admin/projects`
- `PUT /api/admin/projects/{id}`
- `DELETE /api/admin/projects/{id}`

### Clients
- `GET /api/clients`
- `GET /api/clients/{id}`
- `POST /api/admin/clients`
- `PUT /api/admin/clients/{id}`
- `DELETE /api/admin/clients/{id}`

### Skills
- `GET /api/skills`
- `GET /api/skills/{id}`
- `POST /api/admin/skills`
- `PUT /api/admin/skills/{id}`
- `DELETE /api/admin/skills/{id}`

### Past Employment
- `GET /api/employment`
- `GET /api/employment/{id}`
- `POST /api/admin/employment`
- `PUT /api/admin/employment/{id}`
- `DELETE /api/admin/employment/{id}`

### Certifications
- `GET /api/certifications`
- `GET /api/certifications/{id}`
- `POST /api/admin/certifications`
- `PUT /api/admin/certifications/{id}`
- `DELETE /api/admin/certifications/{id}`

## AI & Chat
- `GET /api/chat/messages`
- `POST /api/chat/messages`

## Analytics
- `GET /api/analytics/usage`
- `GET /api/analytics/request-breakdown`
- `GET /api/analytics/response-times`
- `GET /api/analytics/errors`
- `GET /api/analytics/top-endpoints`
- `GET /api/analytics/trends`

## UI Settings
- `GET /api/user/settings`
- `PUT /api/user/settings`

## Payments (Demo)
- `GET /api/payments`
- `POST /api/payments`
- `GET /api/payments/admin`

## RBAC
- `GET /api/admin/permissions`
- `POST /api/admin/permissions`

## Health
- `GET /health`
- `GET /api/v1/health`
- `GET /actuator/metrics`

---
For Swagger UI: `GET /api/docs`
