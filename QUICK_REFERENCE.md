# 🚀 Quick Reference Guide

## Common Commands

### Backend

```bash
# Start development server
npm run dev

# Start production server
npm start

# Stop server
Ctrl + C

# Install dependencies
npm install

# View MongoDB data
# Use MongoDB Compass or Atlas UI
```

### Frontend

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint

# Format code
npm run format
```

### Database

```bash
# Start MongoDB locally
mongod

# Connect to MongoDB (from another terminal)
mongo

# View databases
show dbs

# Switch to college-connect database
use college-connect

# View collections
show collections

# View data
db.users.find()
db.posts.find()
db.events.find()
db.notes.find()
db.marketplaceitems.find()
```

---

## Important Files to Edit

| File                             | Purpose          | When to Edit                  |
| -------------------------------- | ---------------- | ----------------------------- |
| `backend/.env`                   | Backend config   | Never commit! Local only      |
| `frontend/.env.local`            | Frontend config  | Never commit! Local only      |
| `backend/src/server.js`          | API setup        | Add new routes                |
| `frontend/src/App.jsx`           | App routing      | Add new pages                 |
| `backend/src/models/*`           | Database schemas | Add fields to users/posts/etc |
| `frontend/src/utils/apiCalls.js` | API calls        | Add new API functions         |

---

## Key Endpoints

### Posts

- `GET /api/posts/all` - Get all posts
- `POST /api/posts` - Create post
- `GET /api/posts/:id` - Get post
- `POST /api/posts/:id/like` - Like post
- `POST /api/posts/:id/comment` - Comment on post

### Events

- `GET /api/events/all` - Get all events
- `POST /api/events` - Create event
- `POST /api/events/:id/attend` - Attend event

### Notes

- `GET /api/notes/all` - Get all notes
- `POST /api/notes` - Create note

### Marketplace

- `GET /api/marketplace/all` - Get all items
- `POST /api/marketplace` - Create item

---

## Troubleshooting

### "Cannot find module 'mongoose'"

```bash
cd backend
npm install mongoose
```

### "Port 5000 is already in use"

```bash
# Kill process using port 5000
lsof -ti:5000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :5000   # Windows
```

### "MongoDB connection refused"

```bash
# Start MongoDB
mongod

# Or use MongoDB Atlas cloud database
# Update MONGO_URI in .env
```

### "CORS error in frontend"

```bash
# Make sure backend is running
# Check CORS_ORIGIN in backend/.env
# Should be: http://localhost:5173 (for dev)
```

### "Module not found errors"

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## Environment Setup Checklist

- [ ] MongoDB running (local or Atlas URI set)
- [ ] JWT_SECRET set in backend/.env
- [ ] VITE_API_URL set in frontend/.env.local (http://localhost:5000/api)
- [ ] Node.js installed (v14+)
- [ ] npm/yarn installed
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Both servers running
- [ ] Accessing http://localhost:5173

---

## File Structure Quick Reference

```
backend/
  src/
    models/       ← Database schemas
    controllers/  ← Business logic
    routes/       ← API endpoints
    middleware/   ← Auth, error handling
    server.js     ← Express app

frontend/
  src/
    pages/        ← Full pages
    components/   ← Reusable components
    utils/        ← Helper functions
    context/      ← State management
    hooks/        ← Custom React hooks
    App.jsx       ← Main app
```

---

## Deployment Checklist

- [ ] Set strong JWT_SECRET
- [ ] Enable HTTPS
- [ ] Set CORS to production domain
- [ ] Use production MongoDB URI
- [ ] Set NODE_ENV=production
- [ ] Build frontend (npm run build)
- [ ] Review error logs
- [ ] Set up monitoring
- [ ] Backup database
- [ ] Test all features

---

## Performance Tips

1. **Enable caching**: Use browser cache headers
2. **Compress assets**: Use gzip compression
3. **Optimize images**: Resize and compress
4. **Lazy load**: Load components on demand
5. **Database indexing**: Index frequently queried fields
6. **API pagination**: Limit results per page
7. **Rate limiting**: Prevent abuse
8. **CDN**: Serve static files from CDN

---

## Security Tips

1. Never commit .env files
2. Use strong JWT_SECRET
3. Validate all inputs
4. Hash passwords with bcrypt
5. Use HTTPS in production
6. Enable CORS properly
7. Sanitize user input
8. Keep dependencies updated

---

## Useful VS Code Extensions

- REST Client - Send HTTP requests
- Prettier - Code formatter
- ESLint - Code linting
- Thunder Client - API testing
- MongoDB for VS Code
- Thunder Client

---

## Quick Links

- MongoDB Docs: https://docs.mongodb.com
- Express Docs: https://expressjs.com
- React Docs: https://react.dev
- Tailwind Docs: https://tailwindcss.com
- Framer Motion: https://www.framer.com/motion
- Vite Docs: https://vitejs.dev

---

## When Things Go Wrong

1. **Read the error message carefully** - It usually tells you what's wrong
2. **Check the console** - Browser dev tools (F12)
3. **Check server logs** - Look at terminal where server is running
4. **Restart servers** - Often fixes temporary issues
5. **Clear node_modules** - Sometimes dependencies get corrupted
6. **Check ports** - Make sure 5000 and 5173 are free
7. **Check .env files** - Make sure they're configured right

---

**Quick Help? Check these files in order:**

1. README.md - General overview
2. ENV_SETUP.md - Environment configuration
3. DEPLOYMENT.md - How to deploy
4. IMPLEMENTATION_SUMMARY.md - What was done

**Still stuck? Review the code comments in the source files!**
