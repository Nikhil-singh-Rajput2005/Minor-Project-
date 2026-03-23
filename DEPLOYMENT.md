# Deployment Guide - College Connect

## 🚀 Quick Start Guide

### 1. Local Development Setup (5 minutes)

```bash
# Clone repository
git clone <repo-url>
cd minor-project

# Backend Setup
cd backend
npm install
# Copy .env from ENV_SETUP.md and create .env file
npm run dev
# Backend will run on http://localhost:5000

# Frontend Setup (new terminal)
cd frontend
npm install
npm run dev
# Frontend will run on http://localhost:5173
```

**Visit**: http://localhost:5173

---

## 🌐 Production Deployment

### Option 1: Heroku + MongoDB Atlas (Recommended for beginners)

#### Backend Deployment

1. **Create Heroku Account**: Sign up at heroku.com

2. **Prepare Backend**:

```bash
cd backend
# Create Procfile
echo "web: node src/server.js" > Procfile

# Install Heroku CLI
# Then login and deploy:
heroku login
heroku create college-connect-backend
heroku config:set MONGO_URI=<your_atlas_uri>
heroku config:set JWT_SECRET=<strong_random_key>
git push heroku main
```

3. **MongoDB Atlas Setup**:
   - Create account at mongodb.com/atlas
   - Create free cluster
   - Add connection string to Heroku

#### Frontend Deployment (Netlify)

1. **Build Frontend**:

```bash
cd frontend
npm run build
```

2. **Deploy to Netlify**:
   - Drag & drop `dist` folder to Netlify
   - Or connect GitHub repo for auto-deploys
   - Add environment variable: `VITE_API_URL=<heroku-backend-url>`

---

### Option 2: Docker Deployment

#### Create Docker Files

**Backend/Dockerfile**:

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

**Frontend/Dockerfile**:

```dockerfile
FROM node:16-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

#### Deploy with Docker Compose

**docker-compose.yml**:

```yaml
version: "3.8"
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      MONGO_URI: mongodb://mongo:27017/college-connect
      JWT_SECRET: ${JWT_SECRET}
    depends_on:
      - mongo

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

Deploy with:

```bash
docker-compose up -d
```

---

### Option 3: AWS Deployment + S3

1. **Backend**: Deploy to AWS EC2 or Elastic Beanstalk
2. **Frontend**: Deploy to AWS S3 + CloudFront
3. **Database**: Use AWS RDS for MongoDB or Atlas
4. **Storage**: Use S3 for file uploads

---

### Option 4: DigitalOcean App Platform

1. Create App on DigitalOcean
2. Connect GitHub repo
3. Configure environment variables
4. Auto-deploys on push

---

## 🔒 Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Enable HTTPS everywhere
- [ ] Set CORS to production domain only
- [ ] Enable MongoDB authentication
- [ ] Use environment variables for all secrets
- [ ] Enable HTTPS for MongoDB Atlas
- [ ] Add rate limiting to API
- [ ] Enable request logging
- [ ] Regular backups of database

---

## 📊 Monitoring & Logging

### Uptime Monitoring

- Use Pingdom or UptimeRobot for website monitoring
- Alert if service goes down

### Error Tracking

- Use Sentry for error logging
- Set up alerts for critical errors

### Analytics

- Google Analytics on frontend
- Application Performance Monitoring on backend

---

## 🔄 CI/CD Pipeline (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: "16"
      - run: npm install
      - run: npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.13
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: college-connect-backend
```

---

## 📱 Mobile App (Future)

For React Native deployment:

```bash
npm install -g react-native-cli
npx react-native init CollegeConnect
# Copy components and context from web
# Build APK/IPA for app stores
```

---

## Support

For deployment issues, contact: deploy@collegeconnect.com

**Happy Deploying! 🎉**
