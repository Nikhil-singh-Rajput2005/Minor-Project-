# College Connect - Campus Community Platform

A comprehensive, professional-grade platform for college students to connect, collaborate, and engage with their campus community.

## 🎯 Features

### Core Features

- **User Authentication**: Secure JWT-based login and signup
- **Dashboard**: Personalized hub with stats, quick actions, and activity feed
- **Social Posts**: Create, like, and comment on posts; see campus-wide updates
- **Events**: Discover, create, and attend campus events
- **Groups**: Join and participate in student communities
- **Roommate Matching**: Find compatible roommates
- **Marketplace**: Buy and sell campus items
- **Notes Marketplace**: Share and purchase study materials
- **Chat**: Real-time communication with peers and faculty
- **Faculty Directory**: Search and contact professors by department
- **Notifications**: Stay updated with real-time notifications
- **Search**: Advanced search across posts, events, notes, and items

### UI/UX Features

- Modern, responsive design with Tailwind CSS
- Smooth animations with Framer Motion
- Mobile-first approach
- Intuitive navigation with search bar
- Real-time notifications dropdown
- Professional color schemes and gradients

## 🚀 Tech Stack

### Frontend

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client

### Backend

- **Node.js + Express** - Server framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
├── backend/
│   ├── src/
│   │   ├── controllers/      # Business logic (posts, events, notes, marketplace)
│   │   ├── models/           # MongoDB schemas (User, Post, Event, Note, MarketplaceItem)
│   │   ├── routes/           # API endpoints
│   │   ├── middleware/       # Auth middleware
│   │   ├── config/           # Database configuration
│   │   └── server.js         # Express app setup
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable React components (Navbar, Footer, etc.)
│   │   ├── context/          # React Context (AuthContext)
│   │   ├── pages/            # Page components (Dashboard, Home, Events, etc.)
│   │   ├── utils/            # Helper functions (API calls, validation, formatting)
│   │   ├── hooks/            # Custom React hooks
│   │   ├── styles/           # Global styles
│   │   ├── App.jsx           # Main app component
│   │   └── main.jsx          # Entry point
│   ├── vite.config.js        # Vite configuration
│   └── package.json
│
└── README.md (this file)
```

## 🔧 Installation & Setup

### Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file in backend folder
# Add the following:
# MONGO_URI=mongodb://localhost:27017/college-connect
# JWT_SECRET=your_secret_key_here
# PORT=5000
# NODE_ENV=development

# Start development server
npm run dev
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file in frontend folder (optional)
# Add the following:
# VITE_API_URL=http://localhost:5000/api

# Start development server
npm run dev
```

## 📝 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Posts

- `GET /api/posts/all` - Get all posts
- `POST /api/posts` - Create post (auth required)
- `GET /api/posts/:id` - Get post details
- `POST /api/posts/:id/like` - Like a post (auth required)
- `POST /api/posts/:id/comment` - Comment on post (auth required)

### Events

- `GET /api/events/all` - Get all events
- `POST /api/events` - Create event (auth required)
- `POST /api/events/:id/attend` - RSVP to event (auth required)

### Notes

- `GET /api/notes/all` - Get all notes
- `POST /api/notes` - Create note (auth required)
- `POST /api/notes/:id/download` - Record download (auth required)

### Marketplace

- `GET /api/marketplace/all` - Get all items
- `POST /api/marketplace` - List item (auth required)

## 🎨 Design System

### Colors

- **Primary**: Indigo (from-indigo-600 to-indigo-700)
- **Secondary**: Purple (from-purple-600 to-purple-700)
- **Accents**: Sky, Violet, Emerald, Amber, Rose, Cyan

### Typography

- **Headings**: Extrabold (font-extrabold)
- **Body**: Regular weight with 0.95 line-height
- **Small text**: Gray-600 color

### Spacing

- Base unit: 4px (Tailwind default)
- Margins: 4px, 8px, 16px, 24px, 32px
- Padding: 8px, 12px, 16px, 24px

## 🔐 Security Features

- JWT authentication tokens
- Password hashing with bcryptjs
- Protected routes with authentication middleware
- CORS configuration
- Input validation on both frontend and backend
- Error handling and logging

## 🚀 Performance Optimization

- Code splitting with React Router
- Image optimization with lazy loading
- Debounced search with validation
- Efficient state management with Context API
- Optimistic UI updates
- Cached API responses (frontend)

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interface
- Mobile menu with hamburger navigation
- Responsive grid layouts

## 🧪 Testing (Coming Soon)

- Jest for unit tests
- React Testing Library
- Postman collection for API testing

## 📚 Documentation

- Comprehensive code comments
- API documentation (see API Endpoints above)
- Component prop documentation
- Setup guides for development and deployment

## 🎯 Future Roadmap

- [ ] Real-time chat with WebSocket (Socket.io)
- [ ] Image/file uploads with AWS S3
- [ ] Advanced search with filters
- [ ] Analytics dashboard
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Payment integration
- [ ] Recommendation system

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 💡 Support

For support, email support@collegeconnect.com or open an issue in the repository.

---

**Made with ❤️ for college communities worldwide**
