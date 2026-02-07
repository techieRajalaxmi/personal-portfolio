# Security Overview

## Authentication
- JWT-based authentication for API requests.
- Passwords hashed with BCrypt.
- OAuth callback endpoints scaffolded for Google/GitHub.

## Authorization
- Role-based access control (RBAC).
- Permissions attached to roles.
- Admin-only endpoints protected with `ROLE_ADMIN`.

## Token Handling
- JWT token stored on client.
- API requests include `Authorization: Bearer <token>`.

## Recommended Practices
- Rotate JWT secret in production.
- Use HTTPS in production.
- Enable CORS for trusted origins only.
