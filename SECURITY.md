# Backend Security Guide

## Overview

This guide outlines all security measures implemented in the College Connect backend.

---

## 1. Input Validation

### Joi Schemas (`backend/src/validation/schemas.js`)

All API endpoints validate input using Joi:

```javascript
// Example: User registration
- name: 2-50 characters
- email: Valid email format
- password: Must contain uppercase, lowercase, number, special character
- confirmPassword: Must match password
```

### Custom Validation

```javascript
// In your endpoint:
const { error, value } = schema.validate(req.body);
if (error) {
  return res.status(400).json({ errors: details });
}
```

---

## 2. Input Sanitization

### XSS Prevention (`backend/src/middleware/sanitization.js`)

All user inputs are sanitized to prevent XSS attacks:

```javascript
// Applied automatically to all request bodies
app.use(sanitizeMiddleware);

// Manual sanitization
const clean = sanitizeString(userInput);
```

---

## 3. Password Security

### Requirements

- **Minimum Length**: 8 characters
- **Uppercase**: At least one A-Z
- **Lowercase**: Automatic (required)
- **Numbers**: At least one 0-9
- **Special Characters**: At least one !@#$%^&\*

### Hashing

```javascript
// Bcrypt configuration
- Rounds: 10 (default, configurable)
- Automatic hashing on user.save()
```

### Example

```javascript
const validation = validatePasswordStrength("MyPass123!");
if (!validation.isValid) {
  // validation.errors contains specific issues
}
```

---

## 4. Authentication & Authorization

### JWT Configuration

```
ACCESS TOKEN
├─ Secret: process.env.JWT_SECRET
├─ Expiry: 30 days (configurable)
└─ Used in: Authorization header

REFRESH TOKEN
├─ Secret: process.env.JWT_REFRESH_SECRET
├─ Expiry: 7 days
└─ Used for: Token renewal
```

### Token Verification

```javascript
// Protected route middleware
app.get("/api/protected", protect, controller);

// Token is verified automatically
// User is attached to req.user
```

### Password Change

```
POST /api/auth/change-password
Requires: Current password, New password, Confirmation
Features: Password strength validation
```

---

## 5. Rate Limiting

### Configuration (`backend/src/middleware/rateLimiter.js`)

```javascript
// General API endpoints
apiLimiter: 100 requests per 15 minutes

// Authentication endpoints
authLimiter: 5 requests per 15 minutes

// Password reset
passwordResetLimiter: 3 requests per hour
```

### Usage

```javascript
app.post("/api/auth/signup", authLimiter, signup);
app.post("/api/auth/login", authLimiter, login);
```

---

## 6. Security Headers

### Helmet.js (`backend/src/server.js`)

```javascript
app.use(helmet());
// Automatically sets:
// ✓ X-Content-Type-Options: nosniff
// ✓ Strict-Transport-Security
// ✓ X-Frame-Options: DENY
// ✓ Content-Security-Policy
// ✓ X-XSS-Protection
```

---

## 7. CORS Configuration

```javascript
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);
```

Configure in `.env`:

```
CORS_ORIGIN=https://yourdomain.com
```

---

## 8. Error Handling Security

### What NOT to expose

```javascript
// ❌ DO NOT SEND IN PRODUCTION
{
  error: err.stack,
  details: db_query,
  secrets: process.env
}

// ✅ DO SEND
{
  success: false,
  message: "Invalid credentials",
  // No sensitive details
}
```

### Development vs Production

```javascript
// In error handler:
if (process.env.NODE_ENV === "development") {
  // Include stack traces
} else {
  // Generic error messages only
}
```

---

## 9. Logging

### What to log

```javascript
✓ Authentication attempts
✓ Authorization failures
✓ Database errors
✓ Critical operations
✓ Security events

✗ Never log passwords
✗ Never log sensitive data
✗ Never log user tokens
```

### Usage

```javascript
const logger = require("./utils/logger");

logger.info("User registered: user@email.com");
logger.warn("Failed login attempt: user@email.com");
logger.error("Database connection failed:", error);
```

---

## 10. Database Security

### Indexes Added

- **email**: For user lookups (indexed for uniqueness)
- **createdAt**: For timeline queries
- **userId, postId**: For relationship queries

### Best Practices

```javascript
✓ Always index fields used in WHERE clauses
✓ Use Schema validation
✓ Hash sensitive fields
✓ Never store passwords in plain text
✓ Use role-based access control
```

---

## 11. Environment Variables

### Required Variables

```bash
# Authentication
JWT_SECRET=long_random_string_min_32_chars
JWT_REFRESH_SECRET=another_long_random_string

# Security
BCRYPT_ROUNDS=10
MIN_PASSWORD_LENGTH=8

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS
CORS_ORIGIN=https://yourdomain.com
```

### Never Commit `.env` Files

```bash
# .gitignore
.env
.env.local
.env.*.local
```

---

## 12. Common Vulnerabilities Addressed

| Vulnerability             | Solution                            |
| ------------------------- | ----------------------------------- |
| **SQL Injection**         | Mongoose ODM + validation           |
| **XSS Attacks**           | Input sanitization with xss package |
| **CSRF**                  | CORS configuration                  |
| **Brute Force**           | Rate limiting per IP                |
| **Weak Passwords**        | Password strength validation        |
| **Token Theft**           | Refresh token rotation pattern      |
| **Unvalidated Redirects** | By design (SPA)                     |
| **Broken Authentication** | JWT + refresh tokens                |

---

## 13. API Security Headers

Example secure API response:

```javascript
{
  "success": true,
  "data": { ... },
  // No sensitive info exposed
}
```

With HTTP headers:

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000
Content-Security-Policy: default-src 'self'
```

---

## 14. API Endpoint Security

### Public Endpoints (No Auth Required)

```
POST   /api/auth/signup
POST   /api/auth/login
POST   /api/auth/refresh
GET    /api/health
```

### Protected Endpoints (Auth Required)

```
GET    /api/auth/me
POST   /api/auth/change-password
GET    /api/events
GET    /api/posts
... (most endpoints)
```

---

## 15. Deployment Security Checklist

- [ ] All `.env` variables set in production
- [ ] `NODE_ENV` set to `production`
- [ ] HTTPS enforced (no HTTP)
- [ ] Helmet.js enabled
- [ ] Rate limiting configured
- [ ] CORS origin restricted to your domain
- [ ] Logging enabled and monitored
- [ ] Database backed up regularly
- [ ] API keys rotated periodically
- [ ] Security vulnerabilities scanned

---

## 16. Monitoring & Alerting

### What to Monitor

- Failed login attempts
- Rate limit violations
- Error rates
- Database connection issues
- Unusual traffic patterns

### Logging

```javascript
logger.warn(`Failed login: ${email}`);
logger.error("Database error:", error);
logger.info(`Password changed: ${user.email}`);
```

---

## 17. Regular Security Tasks

### Monthly

- [ ] Review error logs
- [ ] Check rate limiting effectiveness
- [ ] Audit user access logs
- [ ] Review new dependencies

### Quarterly

- [ ] Rotate JWT secrets
- [ ] Update dependencies
- [ ] Security audit
- [ ] Penetration testing

### Annually

- [ ] Comprehensive security review
- [ ] Update security policies
- [ ] Team security training

---

## Quick Reference

### Enable Security Middleware

```javascript
// Already enabled in server.js
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(sanitizeMiddleware);
app.use(authLimiter);
```

### Validate User Input

```javascript
const { error, value } = authSchemas.login.validate(req.body);
if (error) throw new ApiError(400, "Validation failed", details);
```

### Log Security Events

```javascript
logger.warn(`Unauthorized access attempt from ${req.ip}`);
```

### Protect Routes

```javascript
router.get("/protected", protect, controller);
```

---

For more details, see:

- `backend/.env.example` - Environment variables
- `backend/src/validation/schemas.js` - Validation schemas
- `backend/src/middleware/rateLimiter.js` - Rate limiting
- `backend/src/utils/helpers.js` - Security helpers
