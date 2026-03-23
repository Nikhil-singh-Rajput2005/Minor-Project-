# Frontend Improvements & Best Practices

## Overview

This guide documents all improvements made to the Campus Connect frontend.

---

## 1. Error Boundary Component

### What it does

Catches React component errors and displays a user-friendly error page instead of a blank screen.

### Location

```
frontend/src/components/ErrorBoundary.jsx
```

### Usage

```javascript
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <YourApp />
    </ErrorBoundary>
  );
}
```

### Features

- ✓ Catches React rendering errors
- ✓ User-friendly error display
- ✓ Debug information in development
- ✓ Recovery button
- ✓ Error logging capability

---

## 2. Loading Spinner Component

### What it does

Reusable animated loading indicator for async operations.

### Location

```
frontend/src/components/LoadingSpinner.jsx
```

### Usage

```javascript
import LoadingSpinner from "./components/LoadingSpinner";

<LoadingSpinner size="md" />;
// Sizes: sm, md, lg
```

### Benefits

- ✓ Consistent loading UI
- ✓ Smooth Framer Motion animation
- ✓ Responsive sizing
- ✓ Tailwind styled

---

## 3. Toast Notification Component

### What it does

Display temporary notification messages to users.

### Location

```
frontend/src/components/Toast.jsx
```

### Usage

```javascript
import Toast from "./components/Toast";
import { useState } from "react";

function MyComponent() {
  const [showToast, setShowToast] = useState(false);

  return (
    <>
      <Toast
        show={showToast}
        message="Action completed successfully!"
        type="success"
        duration={4000}
        onClose={() => setShowToast(false)}
      />
    </>
  );
}
```

### Types

- `success` - Green background
- `error` - Red background
- `warning` - Yellow background
- `info` - Blue background

---

## 4. Environment Variables

### File

```
frontend/.env.example
```

### Key Variables

```bash
# API Configuration
VITE_API_URL=http://localhost:5000/api

# Feature Flags
VITE_ENABLE_NOTIFICATIONS=true
VITE_ENABLE_CHAT=true
VITE_ENABLE_MARKETPLACE=true

# Debug Mode
VITE_DEBUG=false
VITE_LOG_LEVEL=info
```

### Setup

```bash
cp .env.example .env.local
# Edit with your values
```

---

## 5. Updated Package.json

### New Dependencies

```json
{
  "@testing-library/react": "Testing utilities",
  "@testing-library/jest-dom": "DOM matchers",
  "vite-plugin-visualizer": "Bundle size analysis",
  "vitest": "Frontend testing framework"
}
```

### New Scripts

```bash
npm run lint       # Run ESLint
npm run lint:fix   # Auto-fix linting issues
```

---

## 6. API Integration Best Practices

### Setup (`frontend/src/utils/api.js`)

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Auto add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
    }
  },
);
```

### Usage

```javascript
import api from "../utils/api";

// Automatic token handling
const res = await api.get("/api/events");
const res = await api.post("/api/posts", { content: "Hello" });
```

---

## 7. Authentication Context

### Location

```
frontend/src/context/AuthContext.jsx
```

### Provides

```javascript
{
  user,              // Current user object
  isAuthenticated,   // Boolean
  loading,           // Loading state
  error,            // Error message
  login,            // (email, password) => Promise
  signup,           // (name, email, password) => Promise
  logout,           // () => void
  updateProfile,    // (updates) => Promise
}
```

### Usage

```javascript
import { useAuth } from "../context/AuthContext";

function MyComponent() {
  const { user, logout } = useAuth();

  return (
    <div>
      Hello, {user?.name}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

## 8. Protected Routes

### Location

```
frontend/src/components/ProtectedRoute.jsx
```

### Usage

```javascript
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### Behavior

- ✓ Redirects unauthenticated users to login
- ✓ Checks token validity
- ✓ Prevents unauthorized access

---

## 9. Component Structure

### Recommended Organization

```
frontend/src/
├── components/
│   ├── common/
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── ErrorBoundary.jsx
│   ├── LoadingSpinner.jsx
│   ├── Toast.jsx
│   └── ...
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   ├── Dashboard.jsx
│   └── ...
├── hooks/
│   └── useAuth.js
├── utils/
│   ├── api.js
│   ├── animations.js
│   └── helpers.js
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx
```

---

## 10. Performance Optimization

### Image Optimization

```javascript
// Use lazy loading for images
<img src={url} loading="lazy" alt="description" />
```

### Code Splitting

```javascript
// Use React.lazy for route-based splitting
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const Events = React.lazy(() => import("./pages/Events"));

// Use with Suspense
<Suspense fallback={<LoadingSpinner />}>
  <Dashboard />
</Suspense>;
```

### Bundle Analysis

```bash
# Analyze bundle size
npm run build
npm run preview
# Use vite-plugin-visualizer to see breakdown
```

---

## 11. Error Handling Patterns

### Try-Catch in API Calls

```javascript
try {
  const response = await api.get("/api/data");
  setData(response.data);
} catch (error) {
  console.error("Error:", error);
  setError(error.response?.data?.message || "An error occurred");
}
```

### Using Error Boundary

```javascript
function App() {
  return (
    <ErrorBoundary>
      <Layout />
    </ErrorBoundary>
  );
}
```

### Toast for User Feedback

```javascript
const showError = (message) => {
  setToast({
    show: true,
    message,
    type: "error",
  });
};
```

---

## 12. Loading States

### Example

```javascript
import LoadingSpinner from "./components/LoadingSpinner";

function DataList() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/api/items");
        setData(res.data.data);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner />;

  return <div>{/* render data */}</div>;
}
```

---

## 13. Form Validation

### Pattern

```javascript
const [formData, setFormData] = useState({
  email: "",
  password: "",
  errors: {},
});

const validate = () => {
  const errors = {};
  if (!formData.email) errors.email = "Email required";
  if (formData.password.length < 8) errors.password = "Min 8 chars";
  return errors;
};

const handleSubmit = (e) => {
  e.preventDefault();
  const errors = validate();
  if (Object.keys(errors).length > 0) {
    setFormData((prev) => ({ ...prev, errors }));
    return;
  }
  // Submit form
};
```

---

## 14. Animation Best Practices

### Using Framer Motion

```javascript
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>;
```

### Performance Tips

- ✓ Use GPU-accelerated properties (transform, opacity)
- ✓ Avoid animating dimensions
- ✓ Use layout={false} for non-layout animations
- ✓ Keep animations under 60fps

---

## 15. Testing Setup

### Frontend Tests

```bash
# Run tests
npm run test

# Watch mode
npm run test:watch

# With coverage
npm run test:coverage
```

### Test Structure

```javascript
import { render, screen } from "@testing-library/react";
import { AuthProvider } from "../context/AuthContext";

describe("MyComponent", () => {
  it("should render correctly", () => {
    render(
      <AuthProvider>
        <MyComponent />
      </AuthProvider>,
    );
    expect(screen.getByText("Expected Text")).toBeInTheDocument();
  });
});
```

---

## 16. Accessibility (a11y)

### ARIA Labels

```javascript
<button aria-label="Close menu" onClick={closeMenu}>
  ✕
</button>
```

### Semantic HTML

```javascript
<nav>Navigation</nav>
<main>Main content</main>
<footer>Footer</footer>
<article>Article</article>
<section>Section</section>
```

### Color Contrast

- ✓ Use Tailwind's built-in accessible colors
- ✓ Test with accessibility tools
- ✓ Ensure sufficient contrast ratios

---

## 17. Security Best Practices

### Store Tokens Securely

```javascript
// localStorage (OK for this app)
localStorage.setItem("token", response.token);
localStorage.setItem("user", JSON.stringify(user));

// Note: In production, consider httpOnly cookies
```

### Never Store Sensitive Data in localStorage

```javascript
// ✓ DO
localStorage.setItem("token", token);

// ✗ DON'T
localStorage.setItem("password", password);
localStorage.setItem("creditCard", cardData);
```

### Validate on Client & Server

```javascript
// Client-side is for UX only
const errors = validateForm(data);

// Server-side is for security
// Always validate on backend too!
```

---

## 18. Common Issues & Solutions

### Issue: CORS Errors

```javascript
// Solution: Check CORS_ORIGIN in backend .env
// Ensure frontend URL matches CORS_ORIGIN
```

### Issue: 401 Unauthorized

```javascript
// Solution: Token might be expired
// Implement token refresh logic
await api.post("/api/auth/refresh", { refreshToken });
```

### Issue: Blank Page

```javascript
// Solution: Use Error Boundary to catch errors
// Check console for React errors
```

---

## 19. Deployment Checklist

- [ ] `.env.local` set with production values
- [ ] `VITE_DEBUG` set to false
- [ ] API URL points to production backend
- [ ] Build successful: `npm run build`
- [ ] No console errors or warnings
- [ ] All routes tested
- [ ] Responsive design verified
- [ ] Error boundary working
- [ ] Loading states visible
- [ ] Toast notifications working

---

## 20. Useful React Hooks

### Custom Hooks

```javascript
// useAuth - Already provided
const { user, logout } = useAuth();

// useAsync - For API calls
const { data, loading, error } = useAsync(api.get("/data"));

// useLocalStorage - Persist state
const [value, setValue] = useLocalStorage("key", initialValue);
```

---

## Quick Reference

### Start Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Analyze Bundle Size

```bash
npm run build
npm run preview
```

### Fix Linting Issues

```bash
npm run lint:fix
```

---

For more information:

- See `frontend/.env.example` for configuration
- Check `frontend/src/utils/api.js` for API setup
- Review `frontend/src/context/AuthContext.jsx` for auth
- Examine component examples in `frontend/src/components/`
