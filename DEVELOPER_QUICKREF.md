# ⚡ Campus Connect - Developer Quick Reference

## 🚀 Essential Imports

```javascript
// Theme Management
import { useTheme } from "../context/ThemeContext";

// Notifications
import { useNotification } from "../context/NotificationContext";

// Search Utilities
import {
  globalSearch,
  searchEvents,
  searchPosts,
  filterByDateRange,
  sortBy,
} from "../utils/searchUtils";
```

---

## 🎨 Dark Mode Usage

```javascript
// Get current theme
const { isDark, toggleTheme } = useTheme();

// Apply conditional styling
className={isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}

// Use in inline styles
style={{
  backgroundColor: isDark ? '#111827' : '#ffffff',
  color: isDark ? '#ffffff' : '#111827'
}}
```

---

## 🔔 Notifications API

```javascript
const {
  addNotification, // Add new notification
  removeNotification, // Remove by ID
  markAsRead, // Mark as read
  markAllAsRead, // Mark all as read
  clearAll, // Clear all notifications
  unreadCount, // Get unread count
  notifications, // Get all notifications
} = useNotification();

// Examples
addNotification("Success!", "success"); // Auto-dismiss 5s
addNotification("Error!", "error", 10000); // Custom duration
addNotification("Manual close only", "warning", 0); // No auto-dismiss

// Types: 'success', 'error', 'warning', 'info'
```

---

## 🔍 Search API

```javascript
// Global search across all categories
const results = globalSearch(query, {
  events: eventsArray,
  posts: postsArray,
  notes: notesArray,
  marketplace: marketplaceArray,
});

// Returns: { events: [], posts: [], notes: [], marketplace: [] }

// Category-specific
searchEvents(query, events);
searchPosts(query, posts);
searchNotes(query, notes);
searchMarketplace(query, items);

// Filtering & Sorting
filterByCategory(items, "events");
filterByDateRange(items, "2024-01-01", "2024-12-31");
filterByPriceRange(items, 100, 500);
sortBy(items, "createdAt", "desc");
```

---

## 🎨 Glassmorphism Classes

```jsx
// Glass card
<div className="glass-card dark:glass-card-dark">
  Content with glass effect
</div>

// Glass input
<input className="glass-input" />

// Glass button
<button className="glass-button">Click Me</button>

// Custom glass
<div className="glass">
  Custom glass background
</div>

// Animations
<div className="gradient-animation">Animated gradient</div>
<div className="shimmer">Loading state</div>
<div className="float-animation">Floating element</div>
<div className="pulse-soft">Pulsing effect</div>
```

---

## 📱 Component Structure

```jsx
import { useTheme } from "../context/ThemeContext";
import { useNotification } from "../context/NotificationContext";

export default function MyComponent() {
  const { isDark } = useTheme();
  const { addNotification } = useNotification();

  const handleClick = () => {
    try {
      // Do something
      addNotification("Action completed!", "success");
    } catch (error) {
      addNotification(`Error: ${error.message}`, "error");
    }
  };

  return (
    <div className={isDark ? "dark-styles" : "light-styles"}>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}
```

---

## 🔐 Backend API Response

```javascript
// Success response
{
  success: true,
  data: { /* actual data */ },
  message: "Operation completed"
}

// Error response
{
  success: false,
  error: "Error message",
  statusCode: 400
}

// Paginated response
{
  success: true,
  data: [ /* items */ ],
  pagination: {
    page: 1,
    totalPages: 5,
    totalCount: 45,
    limit: 10
  }
}
```

---

## 🎯 Common Patterns

### Theme Aware Component

```javascript
const ThemedCard = ({ title, content }) => {
  const { isDark } = useTheme();

  return (
    <div
      className={`
      p-6 rounded-lg transition-colors
      ${
        isDark
          ? "bg-gray-800 text-white border-gray-700"
          : "bg-white text-gray-900 border-gray-300"
      } border
    `}
    >
      <h3 className="font-bold">{title}</h3>
      <p>{content}</p>
    </div>
  );
};
```

### Async Action with Notification

```javascript
const handleAsyncAction = async () => {
  const id = addNotification("Loading...", "info", 0); // Don't auto-dismiss

  try {
    const data = await fetchData();
    removeNotification(id);
    addNotification("Loaded successfully!", "success");
  } catch (error) {
    removeNotification(id);
    addNotification(error.message, "error");
  }
};
```

### Smart Search Component

```javascript
const SmartSearch = () => {
  const [results, setResults] = useState([]);
  const { addNotification } = useNotification();

  const handleSearch = (query) => {
    const allData = {
      events: apiData.events,
      posts: apiData.posts,
      notes: apiData.notes,
      marketplace: apiData.marketplace,
    };

    const found = globalSearch(query, allData);
    setResults(found);
    addNotification(
      `Found ${Object.values(found).flat().length} results`,
      "info",
    );
  };

  return (
    <div>
      <input onChange={(e) => handleSearch(e.target.value)} />
      {/* Display results */}
    </div>
  );
};
```

---

## 🛠️ Troubleshooting

### Theme not persisting?

- Clear localStorage: `localStorage.clear()`
- Check `ThemeContext` provider in `main.jsx`
- Verify page refresh works

### Search not working?

- Check data structure matches expected format
- Verify all required fields in objects
- Check console for errors
- Ensure `searchUtils.js` imported correctly

### Notifications not appearing?

- Verify `NotificationProvider` in `main.jsx`
- Check `NotificationContainer` in App
- Inspect z-index conflicts
- Verify `addNotification` hook usage

### Dark mode CSS not applied?

- Ensure `useTheme()` hook imported
- Check conditional classNames syntax
- Verify Tailwind dark mode enabled
- Clear CSS cache (Ctrl+F5)

---

## 📊 Quick Stats

| Feature               | Lines | Status |
| --------------------- | ----- | ------ |
| ThemeContext          | 50    | ✅     |
| ThemeToggle           | 55    | ✅     |
| NotificationContext   | 70    | ✅     |
| NotificationContainer | 150+  | ✅     |
| SearchUtils           | 120+  | ✅     |
| SearchBar             | 280+  | ✅     |
| Glassmorphism CSS     | 100+  | ✅     |
| Component Updates     | 200+  | ✅     |

---

## 🚀 Performance Tips

1. **Memoize heavily used hooks**

   ```javascript
   const ThemeMemo = memo(ThemeConsumer);
   ```

2. **Debounce search**

   ```javascript
   const debounce = (fn, delay) => {
     let timer;
     return (...args) => {
       clearTimeout(timer);
       timer = setTimeout(() => fn(...args), delay);
     };
   };
   ```

3. **Lazy load components**

   ```javascript
   const SearchBar = lazy(() => import("./SearchBar"));
   ```

4. **Optimize re-renders**
   ```javascript
   const shouldUpdate = useCallback(() => {
     // Check conditions
   }, [dependencies]);
   ```

---

## 📚 File Quick Reference

| File                      | Purpose                    | Size   |
| ------------------------- | -------------------------- | ------ |
| ThemeContext.jsx          | Theme state management     | 50 L   |
| ThemeToggle.jsx           | Theme toggle UI            | 55 L   |
| NotificationContext.jsx   | Notification state         | 70 L   |
| NotificationContainer.jsx | Notification display       | 150 L  |
| searchUtils.js            | Search functions           | 120 L  |
| SearchBar.jsx             | Search UI component        | 280 L  |
| Navbar.jsx                | Navigation with theme      | 330 L  |
| Home.jsx                  | Homepage with theme        | 250 L  |
| App.jsx                   | Main app with providers    | 110 L  |
| main.jsx                  | Entry point with providers | 15 L   |
| index.css                 | Styles & glassmorphism     | 200+ L |

---

## 🔗 Component Relationships

```
App
├── ThemeProvider (ThemeContext)
│   └── NotificationProvider (NotificationContext)
│       └── AppContent
│           ├── Navbar
│           │   ├── ThemeToggle (uses useTheme)
│           │   ├── SearchBar (uses useTheme)
│           │   └── NotificationBell
│           ├── Routes
│           │   ├── Home (uses useTheme)
│           │   ├── Dashboard
│           │   ├── Events
│           │   ├── Posts
│           │   └── ... (all use useTheme)
│           ├── NotificationContainer
│           └── Footer

Hooks Available:
- useTheme() → { isDark, toggleTheme }
- useNotification() → { addNotification, removeNotification, ... }
- useAuth() → { user, isAuthenticated, ... }
```

---

## ⚡ Performance Checklist

Before deploying:

- [ ] All images optimized
- [ ] CSS minified
- [ ] JavaScript minified
- [ ] No console errors
- [ ] Lighthouse score > 90
- [ ] Mobile responsive
- [ ] Dark mode tested
- [ ] Search functionality works
- [ ] Notifications appear
- [ ] No layout shifts

---

## 📱 Responsive Breakpoints

```javascript
// Tailwind default breakpoints
sm: '640px'   // Mobile
md: '768px'   // Tablet
lg: '1024px'  // Desktop
xl: '1280px'  // Large desktop
2xl: '1536px' // Extra large

// Usage
className="text-sm md:text-lg lg:text-xl"
```

---

## 🎯 Summary

**You now have:**

- ✅ Full dark/light mode system
- ✅ Global search across all content
- ✅ Modern notification system
- ✅ Glassmorphism design utilities
- ✅ Professional typography
- ✅ Complete security implementation
- ✅ Comprehensive error handling
- ✅ Full documentation

**Start building!** 🚀

---

**Last Updated**: 2024
**Version**: 1.0.0
