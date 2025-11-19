# Authentication & Authorization Implementation

## Overview
Complete JWT-based authentication and authorization system for the Bebecomce API.

## Features Implemented

### 1. Authentication
- ✅ User registration (POST /auth/register)
- ✅ User login (POST /auth/login)
- ✅ Token refresh (POST /auth/refresh)
- ✅ Get current user profile (GET /auth/me)
- ✅ JWT token generation with access and refresh tokens
- ✅ Password hashing with bcrypt

### 2. Authorization
- ✅ JWT authentication guard
- ✅ Role-based authorization guard
- ✅ Role decorator for protecting endpoints
- ✅ Support for ADMIN and CUSTOMER roles

### 3. Security
- ✅ Passwords hashed with bcrypt (10 rounds)
- ✅ JWT tokens with configurable expiration
- ✅ Separate secrets for access and refresh tokens
- ✅ Request validation with class-validator
- ✅ Type-safe DTOs with TypeScript

## API Endpoints

### Public Endpoints

#### Register
```bash
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "User Name",
  "password": "password123"
}

Response:
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "User Name",
    "role": "CUSTOMER",
    "createdAt": "2025-11-19T..."
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### Login
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: (same as register)
```

#### Refresh Token
```bash
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}

Response:
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Protected Endpoints

#### Get Current User
```bash
GET /auth/me
Authorization: Bearer <accessToken>

Response:
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "User Name",
  "role": "CUSTOMER",
  "createdAt": "2025-11-19T..."
}
```

### Example Protected Endpoint (Admin Only)
```bash
GET /admin
Authorization: Bearer <accessToken>
Requires: ADMIN role

Response:
{
  "message": "This is a protected admin-only endpoint",
  "timestamp": "2025-11-19T..."
}
```

## Usage Examples

### Protecting an Endpoint (Authentication)
```typescript
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';

@Get('profile')
@UseGuards(JwtAuthGuard)
async getProfile(@Request() req) {
  return req.user;
}
```

### Protecting an Endpoint (Role-Based)
```typescript
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { RolesGuard } from './auth/guards/roles.guard';
import { Roles } from './auth/decorators/roles.decorator';
import { UserRole } from '@prisma/client';

@Get('admin-only')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
async adminOnly() {
  return { message: 'Admin access granted' };
}
```

## Environment Variables

Add these to your `.env` file:

```bash
# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-this-in-production"
JWT_REFRESH_EXPIRES_IN="7d"
```

## Project Structure

```
apps/api/src/
├── auth/
│   ├── decorators/
│   │   └── roles.decorator.ts       # Role-based decorator
│   ├── dto/
│   │   ├── login.dto.ts             # Login request DTO
│   │   ├── register.dto.ts          # Registration request DTO
│   │   └── refresh-token.dto.ts     # Refresh token DTO
│   ├── guards/
│   │   ├── jwt-auth.guard.ts        # JWT authentication guard
│   │   └── roles.guard.ts           # Role-based authorization guard
│   ├── strategies/
│   │   └── jwt.strategy.ts          # Passport JWT strategy
│   ├── auth.controller.ts           # Auth endpoints
│   ├── auth.service.ts              # Auth business logic
│   └── auth.module.ts               # Auth module
├── prisma/
│   ├── prisma.service.ts            # Prisma client service
│   └── prisma.module.ts             # Prisma module
└── app.module.ts                    # Root module
```

## Testing

Test users (from seed data):
- **Admin**: admin@bebecomce.com / admin123
- **Customer**: customer@example.com / customer123

Run the test script:
```bash
# Create and run test script
chmod +x /tmp/test-auth.sh
/tmp/test-auth.sh
```

## Swagger Documentation

API documentation is available at:
```
http://localhost:3001/api/docs
```

All authentication endpoints are documented with request/response examples.

## Security Considerations

1. **Token Expiration**: Access tokens expire in 15 minutes by default. Use refresh tokens to get new access tokens.
2. **Password Security**: Passwords are hashed with bcrypt (10 rounds) before storage.
3. **Secret Keys**: Change the JWT secrets in production to secure random values.
4. **HTTPS**: Always use HTTPS in production to protect tokens in transit.
5. **Token Storage**: Store tokens securely on the client (httpOnly cookies recommended for web apps).

## Next Steps

Phase 2.3: Products API
- Create Products module with CRUD endpoints
- Add pagination, filtering, and search
- Protect admin endpoints with role-based guards

Phase 2.4: Categories API
- Create Categories module with CRUD endpoints
- Support nested categories

Phase 2.5: Shopping Cart API
- Implement cart management
- Add/update/remove items from cart
