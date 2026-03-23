# Environment Variables

## Backend (.env)

```
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/college-connect
# For MongoDB Atlas: mongodb+srv://user:password@cluster.mongodb.net/college-connect

# JWT Secret (use a strong random string)
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production

# Server Port
PORT=5000

# Environment
NODE_ENV=development

# CORS Settings (optional)
CORS_ORIGIN=http://localhost:5173

# Email Configuration (for future notifications)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

## Frontend (.env.local)

```
# API Configuration
VITE_API_URL=http://localhost:5000/api

# App Settings
VITE_APP_NAME=College Connect
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_NOTIFICATIONS=true
VITE_ENABLE_CHAT=true
VITE_ENABLE_MARKETPLACE=true
```

## Development Tips

1. **MongoDB Setup**:
   - Local: Install MongoDB and start with `mongod`
   - Atlas: Create account at mongodb.com/atlas and get connection string

2. **JWT Secret**:
   - Generate with: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

3. **CORS**:
   - Adjust CORS_ORIGIN based on your frontend URL

4. **Email** (Optional):
   - Use Gmail with App Passwords (not regular password)
   - Enable 2FA in Gmail account first

---

Do NOT commit actual .env files to version control. Use .env (backend) and .env.local (frontend) locally only.
