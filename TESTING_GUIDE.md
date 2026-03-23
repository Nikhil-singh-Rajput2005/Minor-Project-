# 🧪 Campus Connect - Quick Testing Guide

## Overview

This guide helps you quickly test all the new features added to Campus Connect.

---

## ✅ Testing Checklist

### 1. Dark/Light Mode

**Steps:**

1. Open the app and login
2. Look for the theme toggle in the navbar (sun/moon icon)
3. Click to toggle between light and dark modes
4. Verify the mode persists when you refresh the page
5. Test on multiple pages: Home, Dashboard, Events, Posts

**Expected Behavior:**

- Toggle button appears in navbar
- Colors change smoothly (300ms transition)
- Dark mode: Gray background, white text
- Light mode: White background, dark text
- All elements are readable in both modes

---

### 2. Global Search

**Steps:**

1. Click on the search bar in the navbar
2. Type a search query (e.g., "math", "thursday", "code")
3. See dropdown results appear
4. Hover over results to see categories
5. Click a result to navigate to it

**Expected Behavior:**

- Results appear as you type (debounced for performance)
- Results are grouped by category (Events, Posts, Notes, Marketplace)
- Clicking results navigates to correct page
- Search matches both titles and descriptions
- Results count displayed per category

---

### 3. Notifications

**Steps:**

1. Various actions should trigger notifications
2. Look at top-right corner for notification toast
3. Notifications auto-dismiss after 5 seconds
4. Click X button to manually dismiss
5. Check different notification types:
   - Success (green) - for completed actions
   - Error (red) - for failed actions
   - Warning (yellow) - for alerts
   - Info (blue) - for information

**Expected Behavior:**

- Toast appears at top-right
- Icon matches notification type
- Auto-dismiss works
- Manual close button works
- Timestamp shows

---

### 4. Glassmorphism Design

**Steps:**

1. Navigate to different pages
2. Look for cards and components with glass effect
3. Open developer tools (F12)
4. Check CSS classes for `glass-card`, `glass-input`, etc.
5. Hover over glass elements

**Expected Behavior:**

- Cards have subtle blur and transparency
- Gradient backgrounds visible through glass
- Shadow effects on hover
- Smooth transitions
- Works on both light and dark modes

---

### 5. Google Fonts

**Steps:**

1. Open any page with headings
2. Right-click on heading > Inspect
3. Check font-family in styles
4. Verify fonts loaded in Network tab
5. Test on slow network (DevTools > Network > Slow 3G)

**Expected Behavior:**

- Playfair Display used for headings (h1-h6)
- Poppins used for body text
- Inter used for code blocks
- Fonts load from Google Fonts CDN
- Fallbacks work if fonts don't load

---

## 🔧 Manual Testing Commands

### Test Dark Mode Toggle

```javascript
// In browser console
const toggle = document.querySelector("[data-theme-toggle]");
toggle?.click(); // Toggle theme
localStorage.getItem("theme-preference"); // Check saved preference
```

### Test Search

```javascript
// Simulate search
const searchInput = document.querySelector('input[placeholder*="Search"]');
searchInput.value = "test";
searchInput.dispatchEvent(new Event("input", { bubbles: true }));
```

### Test Notifications

```javascript
// In React component with useNotification hook
const { addNotification } = useNotification();
addNotification("Success!", "success");
addNotification("Error occurred!", "error");
addNotification("Warning!", "warning");
addNotification("Info message", "info");
```

---

## 📱 Mobile Testing

1. **Device Emulation**
   - Chrome DevTools > Device Toolbar
   - Test on iPhone 12/13, Samsung Galaxy

2. **Touch Interactions**
   - Navbar menu opens/closes
   - Search results clickable
   - Notification dismiss on touch

3. **Responsive Breakpoints**
   - Mobile (< 640px)
   - Tablet (640px - 1024px)
   - Desktop (> 1024px)

---

## 🌐 Cross-Browser Testing

Test on:

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Features that need browser testing:**

- CSS backdrop-blur (glassmorphism)
- CSS grid and flexbox
- Local storage
- CSS transitions

---

## ⚡ Performance Testing

1. **Page Load Time**

   ```
   Lighthouse > Performance
   Target: > 90 score
   ```

2. **Search Performance**
   - Type fast in search
   - Verify no lag
   - Check CPU usage (Devtools > Performance)

3. **Animation Smoothness**
   - Toggle theme
   - Open menus
   - Navigate pages
   - Monitor frame rate (should be 60fps)

---

## 🎨 Visual Regression Testing

Create screenshots for:

- Home page (light & dark)
- Dashboard (light & dark)
- Navbar in both themes
- Search dropdown
- Notification toast

Compare before/after for:

- Color consistency
- Text readability
- Spacing alignment
- Shadow effects

---

## 🐛 Bug Report Template

If you find issues:

```
Title: [Feature] Brief description

Environment:
- Browser: Chrome 120
- OS: Windows 11
- Device: Desktop/Mobile

Steps to Reproduce:
1. Go to [page]
2. Click [element]
3. Observe [issue]

Expected Behavior:
[What should happen]

Actual Behavior:
[What actually happened]

Screenshots:
[Attach image]

Console Errors:
[Paste error message]
```

---

## ✅ Sign-off Checklist

- [ ] Dark mode toggle works
- [ ] Dark mode persists on refresh
- [ ] All pages readable in dark mode
- [ ] Search results appear and navigate
- [ ] Search works across all categories
- [ ] Notifications appear for actions
- [ ] Notifications auto-dismiss
- [ ] Glassmorphism effects visible
- [ ] Google Fonts loaded correctly
- [ ] Mobile responsive on all features
- [ ] No console errors
- [ ] Performance acceptable (Lighthouse > 90)

---

## 🔗 Related Files

For troubleshooting:

- [src/context/ThemeContext.jsx](../frontend/src/context/ThemeContext.jsx) - Theme logic
- [src/components/ThemeToggle.jsx](../frontend/src/components/ThemeToggle.jsx) - Toggle button
- [src/utils/searchUtils.js](../frontend/src/utils/searchUtils.js) - Search logic
- [src/context/NotificationContext.jsx](../frontend/src/context/NotificationContext.jsx) - Notifications
- [src/index.css](../frontend/src/index.css) - Glassmorphism & fonts

---

## 💡 Tips for Testing

1. **Use Dark Mode Detection**

   ```javascript
   // Toggle system preference
   // Windows: Settings > System > Display > Theme
   // Mac: System Preferences > General > Appearance
   ```

2. **Test with Different Screen Sizes**
   - DevTools > Responsive Design Mode
   - Ctrl+Shift+M (Windows) or Cmd+Shift+M (Mac)

3. **Clear Cache Between Tests**
   - DevTools > Application > Clear site data
   - Or use Incognito/Private mode

4. **Monitor Network Activity**
   - DevTools > Network tab
   - Filter by type (font, image, etc.)

---

## 📊 Testing Metrics

Track these metrics:

- Page load time
- Time to interactive (TTI)
- Largest contentful paint (LCP)
- Cumulative layout shift (CLS)
- First input delay (FID)

Target for all: < 2 seconds

---

**Last Updated**: 2024
**Version**: 1.0.0
