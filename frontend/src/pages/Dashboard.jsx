import { useEffect, useState, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { getHeroCardClasses, getOverlayClasses, getTextClasses, getNavButtonClasses, getGradientBackgrounds } from '../utils/themeUtils';

const containerVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.12, when: 'beforeChildren' },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  hover: { scale: 1.03, boxShadow: '0 12px 30px rgba(2,6,23,0.12)' },
};

const statIconBg = (colors) => `bg-gradient-to-br ${colors} text-white p-3 rounded-lg shadow-lg ring-1 ring-white/10`;

const CalendarIcon = () => (
  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 7V3M16 7V3M3 11h18M5 21h14a2 2 0 002-2V7H3v12a2 2 0 002 2z" />
  </svg>
);

const PostIcon = () => (
  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10h10M7 6h10M8 16h.01M12 16h.01M16 16h.01" />
  </svg>
);

const PeopleIcon = () => (
  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 21v-2a4 4 0 00-3-3.87M7 21v-2a4 4 0 013-3.87M12 11a4 4 0 100-8 4 4 0 000 8z" />
  </svg>
);

const BellIcon = () => (
  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V4a2 2 0 10-4 0v1.083A6 6 0 004 11v3.159c0 .538-.214 1.055-.595 1.437L2 17h5m8 0a3 3 0 11-6 0h6z" />
  </svg>
);

const initialStats = [
  { title: 'Total Events', value: 12, icon: <CalendarIcon />, color: 'from-sky-500 to-indigo-600' },
  { title: 'My Posts', value: 8, icon: <PostIcon />, color: 'from-violet-500 to-purple-600' },
  { title: 'Connections', value: 45, icon: <PeopleIcon />, color: 'from-emerald-500 to-green-600' },
  { title: 'Notifications', value: 3, icon: <BellIcon />, color: 'from-amber-500 to-orange-600' },
];

const initialRecent = [
  { id: 1, type: 'event', color: 'blue', title: 'Upcoming Tech Fest 2024', subtitle: 'Event starts in 3 days • 156 interested' },
  { id: 2, type: 'message', color: 'purple', title: 'New message from Study Group', subtitle: '2 hours ago • Group Chat', comments: 2 },
  { id: 3, type: 'post', color: 'green', title: 'Your post got 24 new likes', subtitle: '5 hours ago • "Tips for Final Exams"', likes: 24 },
];

const initialCourses = [
  { id: 1, name: 'Data Structures', time: 'Mon 10:00 AM', status: false },
  { id: 2, name: 'Operating Systems', time: 'Tue 2:00 PM', status: false },
  { id: 3, name: 'Discrete Math', time: 'Wed 9:00 AM', status: false },
];

const initialContacts = [
  { id: 101, name: 'Sarah Johnson', avatar: 'S' },
  { id: 102, name: 'Mike Chen', avatar: 'M' },
  { id: 103, name: 'Emma Wilson', avatar: 'E' },
];

const initialFaculty = [
  { id: 201, name: 'Prof. Rahul Sharma', dept: 'Computer Science', email: 'rahul@college.edu', office: 'B-210' },
  { id: 202, name: 'Dr. Priya Singh', dept: 'Mathematics', email: 'priya@college.edu', office: 'A-108' },
  { id: 203, name: 'Prof. Anil Verma', dept: 'Electronics', email: 'anil@college.edu', office: 'C-305' },
  { id: 204, name: 'Dr. Meera Jain', dept: 'Computer Science', email: 'meera@college.edu', office: 'B-220' },
];

const initialNotes = [
  {
    id: 1001,
    title: 'Data Structures Notes - Trees',
    subject: 'Data Structures',
    price: 0,
    content: 'Comprehensive notes on Trees including BST, AVL, Heap with diagrams.',
    sellerId: 101,
    sellerName: 'Sarah Johnson',
    fileName: 'trees-notes.txt',
    downloads: 3,
    forSale: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 1002,
    title: 'Operating Systems - Scheduling',
    subject: 'Operating Systems',
    price: 50,
    content: 'Detailed notes with solved examples for scheduling algorithms.',
    sellerId: 201,
    sellerName: 'Prof. Rahul Sharma',
    fileName: 'os-scheduling.txt',
    downloads: 1,
    forSale: true,
    createdAt: new Date().toISOString(),
  },
];

// --- Marketplace items (replace roommate section with shop/marketplace) ---
const initialShopItems = [
  {
    id: 2001,
    title: 'Used Algorithms (CLRS) Book',
    desc: 'Well-kept paperback, minor markings. Great for exam prep.',
    price: 300,
    sellerId: 102,
    sellerName: 'Mike Chen',
    image: '', // optional image url
    category: 'Books',
    forSale: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2002,
    title: 'HP Laptop Charger',
    desc: 'Genuine charger for HP Pavilion series. Works perfectly.',
    price: 650,
    sellerId: 103,
    sellerName: 'Emma Wilson',
    image: '',
    category: 'Electronics',
    forSale: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2003,
    title: 'Wooden Study Table',
    desc: 'Compact, single-person study table — perfect for dorm rooms.',
    price: 1200,
    sellerId: 101,
    sellerName: 'Sarah Johnson',
    image: '',
    category: 'Furniture',
    forSale: true,
    createdAt: new Date().toISOString(),
  },
];

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const controls = useAnimation();

  const [stats] = useState(initialStats);
  const [recent, setRecent] = useState(initialRecent);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createText, setCreateText] = useState('');
  const [selectedActivity, setSelectedActivity] = useState(null);

  const [courses, setCourses] = useState(initialCourses);
  const [contacts] = useState(initialContacts);
  const [faculty] = useState(initialFaculty);

  const [chatOpen, setChatOpen] = useState(false);
  const [activeContact, setActiveContact] = useState(null);
  const [chatState, setChatState] = useState({
    101: [{ from: 'them', text: 'Hey! Are you joining the meetup?', time: '09:30' }],
    102: [{ from: 'them', text: 'Study group at 4pm?', time: '08:45' }],
  });
  const [chatInput, setChatInput] = useState('');

  // NOTES state
  const [notes, setNotes] = useState(initialNotes);
  // Fix: missing note-related state (was causing runtime error)
  const [notesFilter, setNotesFilter] = useState('all'); // all | forSale | myNotes
  const [showAddNote, setShowAddNote] = useState(false);
  const [noteForm, setNoteForm] = useState({ title: '', subject: '', price: 0, content: '', fileName: '' });
  const [shopItems, setShopItems] = useState(initialShopItems); // new
  const [shopFilter, setShopFilter] = useState('all'); // all | forSale | myItems
  const [categoryFilter, setCategoryFilter] = useState('All'); // category filter
  const [showAddItem, setShowAddItem] = useState(false); // add item modal
  const [itemForm, setItemForm] = useState({ title: '', desc: '', price: 0, category: '', image: '' }); // add item

  // Faculty filter by department
  const [deptFilter, setDeptFilter] = useState('All');

  // Shop rename: navigation helper
  const goEvents = () => navigate('/events');
  const goPosts = () => navigate('/posts');
  const goShop = () => {
    const el = typeof document !== 'undefined' ? document.getElementById('shop-section') : null;
    if (el) {
      // scroll to marketplace section and highlight it briefly
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setShopFilter('forSale'); // show items for sale by default when opening marketplace
      el.classList.add('ring-4', 'ring-indigo-200', 'ring-offset-2', 'ring-offset-white');
      setTimeout(() => {
        el.classList.remove('ring-4', 'ring-indigo-200', 'ring-offset-2', 'ring-offset-white');
      }, 1400);
    } else {
      // fallback - navigate to separate /shop page if present
      navigate('/shop');
    }
  };
  const goGroups = () => navigate('/groups');
  const goProfile = () => navigate('/profile');

  useEffect(() => {
    controls.start('visible');
  }, [controls]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleOpenCreate = () => setShowCreateModal(true);
  const handleCloseCreate = () => {
    setCreateText('');
    setShowCreateModal(false);
  };

  const handleCreateSubmit = (e) => {
    e?.preventDefault?.();
    if (!createText.trim()) return;
    const newActivity = {
      id: Date.now(),
      type: 'post',
      color: 'teal',
      title: createText.trim(),
      subtitle: 'Just now • Created from Dashboard',
      likes: 0,
      comments: 0,
    };
    setRecent((prev) => [newActivity, ...prev]);
    setCreateText('');
    setShowCreateModal(false);
  };

  const handleViewActivity = (activity) => setSelectedActivity(activity);
  const handleCloseActivity = () => setSelectedActivity(null);

  const handleReply = (id) => {
    setRecent((prev) => prev.map((r) => (r.id === id ? { ...r, comments: (r.comments || 0) + 1 } : r)));
  };

  // Attendance handlers
  const toggleAttendance = (id) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, status: !c.status } : c)));
  };
  const markAllPresent = () => setCourses((prev) => prev.map((c) => ({ ...c, status: true })));
  const attendedCount = courses.filter((c) => c.status).length;

  // Chat handlers
  const openChatWith = (contact) => {
    setActiveContact(contact);
    setChatOpen(true);
    setChatState((prev) => ({ ...prev, [contact.id]: prev[contact.id] || [] }));
  };
  const closeChat = () => {
    setChatOpen(false);
    setActiveContact(null);
    setChatInput('');
  };
  const sendChat = () => {
    const text = chatInput.trim();
    if (!text || !activeContact) return;
    setChatState((prev) => {
      const existing = prev[activeContact.id] || [];
      const updated = [...existing, { from: 'me', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }];
      return { ...prev, [activeContact.id]: updated };
    });
    setChatInput('');
  };

  // Faculty view
  const [facultyOpen, setFacultyOpen] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const viewFaculty = (f) => { setSelectedFaculty(f); setFacultyOpen(true); };
  const closeFaculty = () => { setFacultyOpen(false); setSelectedFaculty(null); };

  // Stats click handlers - navigate to relevant pages
  const handleStatClick = (title) => {
    if (title.includes('Events')) goEvents();
    else if (title.includes('Posts')) goPosts();
    else if (title.includes('Connections')) goGroups();
    else navigate('/notifications');
  };

  // NOTES features
  const openAddNote = () => {
    setNoteForm({ title: '', subject: '', price: 0, content: '', fileName: '' });
    setShowAddNote(true);
  };
  const closeAddNote = () => { setShowAddNote(false); setNoteForm({ title: '', subject: '', price: 0, content: '', fileName: '' }); };

  const handleNoteFormChange = (e) => {
    const { name, value } = e.target;
    setNoteForm(prev => ({ ...prev, [name]: name === 'price' ? Number(value) : value }));
  };

  const submitAddNote = (e) => {
    e?.preventDefault?.();
    if (!noteForm.title.trim()) return alert('Title is required');
    const newNote = {
      id: Date.now(),
      title: noteForm.title.trim(),
      subject: noteForm.subject.trim() || 'General',
      price: noteForm.price || 0,
      content: noteForm.content.trim() || 'No content provided',
      sellerId: user?.id ?? 999,
      sellerName: user?.name ?? 'You',
      fileName: noteForm.fileName || `${noteForm.title.trim().replace(/\s+/g, '-')}.txt`,
      downloads: 0,
      forSale: (noteForm.price || 0) > 0,
      createdAt: new Date().toISOString(),
    };
    setNotes(prev => [newNote, ...prev]);
    closeAddNote();
  };

  const buyNote = (noteId) => {
    const note = notes.find(n => n.id === noteId);
    if (!note) return;
    if (note.sellerId === (user?.id ?? 999)) return alert('You cannot buy your own note');
    if (!note.forSale) return alert('This note is not for sale');
    if (!confirm(`Buy "${note.title}" for ₹${note.price}?`)) return;
    // simulate purchase
    setNotes(prev => prev.map(n => n.id === noteId ? { ...n, forSale: false, soldTo: user?.id ?? 999 } : n));
    alert('Purchase successful. You can now download the note.');
  };

  const downloadNote = (note) => {
    const blob = new Blob([`Title: ${note.title}\nSeller: ${note.sellerName}\n\n${note.content}`], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = note.fileName || `${note.title.replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);

    setNotes(prev => prev.map(n => n.id === note.id ? { ...n, downloads: (n.downloads || 0) + 1 } : n));
  };

  const removeNote = (noteId) => {
    if (!confirm('Remove this note?')) return;
    setNotes(prev => prev.filter(n => n.id !== noteId));
  };

  const toggleSaleStatus = (noteId) => {
    setNotes(prev => prev.map(n => n.id === noteId ? { ...n, forSale: !n.forSale } : n));
  };

  const filteredFaculty = deptFilter === 'All' ? faculty : faculty.filter(f => f.dept === deptFilter);
  const uniqueDepts = ['All', ...Array.from(new Set(faculty.map(f => f.dept)))];

  const filteredNotes = notes.filter(n => {
    if (notesFilter === 'all') return true;
    if (notesFilter === 'forSale') return n.forSale;
    if (notesFilter === 'myNotes') return n.sellerId === (user?.id ?? 999);
    return true;
  });

  // SHOP helper functions
  const openAddItem = () => {
    setItemForm({ title: '', desc: '', price: 0, category: '', image: '' });
    setShowAddItem(true);
  };
  const closeAddItem = () => {
    setShowAddItem(false);
    setItemForm({ title: '', desc: '', price: 0, category: '', image: '' });
  };

  const handleItemFormChange = (e) => {
    const { name, value } = e.target;
    setItemForm(prev => ({ ...prev, [name]: name === 'price' ? Number(value) : value }));
  };

  const submitAddItem = (e) => {
    e?.preventDefault?.();
    if (!itemForm.title.trim()) return alert('Title is required');
    const newItem = {
      id: Date.now(),
      title: itemForm.title.trim(),
      desc: itemForm.desc.trim() || 'No details provided.',
      price: itemForm.price || 0,
      sellerId: user?.id ?? 999,
      sellerName: user?.name ?? 'You',
      image: itemForm.image || '',
      category: itemForm.category || 'General',
      forSale: (itemForm.price || 0) > 0,
      createdAt: new Date().toISOString(),
    };
    setShopItems(prev => [newItem, ...prev]);
    closeAddItem();
  };

  const buyItem = (itemId) => {
    const item = shopItems.find(i => i.id === itemId);
    if (!item) return;
    if (item.sellerId === (user?.id ?? 999)) return alert('You cannot buy your own item');
    if (!item.forSale) return alert('This item is not for sale');
    if (!confirm(`Buy "${item.title}" for ₹${item.price}?`)) return;
    // simulate purchase
    setShopItems(prev => prev.map(i => i.id === itemId ? { ...i, forSale: false, soldTo: user?.id ?? 999 } : i));
    alert('Purchase successful. Message the seller to arrange pickup/delivery.');
  };

  const removeItem = (itemId) => {
    if (!confirm('Remove this item from marketplace?')) return;
    setShopItems(prev => prev.filter(i => i.id !== itemId));
  };

  const toggleItemList = (itemId) => {
    setShopItems(prev => prev.map(i => i.id === itemId ? { ...i, forSale: !i.forSale } : i));
  };

  const filteredShopItems = shopItems.filter(i => {
    if (shopFilter === 'all') return true;
    if (shopFilter === 'forSale') return i.forSale;
    if (shopFilter === 'myItems') return i.sellerId === (user?.id ?? 999);
    return true;
  }).filter(i => categoryFilter === 'All' ? true : i.category === categoryFilter);

  const uniqueShopCategories = ['All', ...Array.from(new Set(shopItems.map(i => i.category)))];

  // professional, fixed background SVG (data URI)
  // subtle navy → indigo gradient with soft diagonal accents for a clean, corporate/professional look
  const techSvg = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900' width='1600' height='900'>
      <defs>
        <linearGradient id='bggrad' x1='0' x2='1'>
          <stop offset='0' stop-color='%23103a6d'/>
          <stop offset='1' stop-color='%23285fbf'/>
        </linearGradient>
      </defs>
      <rect width='1600' height='900' fill='url(#bggrad)'/>
      <g stroke='%23ffffff' stroke-opacity='0.03' stroke-width='1.6' fill='none'>
        <path d='M0 120h1600M0 240h1600M0 360h1600M0 480h1600M0 600h1600'/>
        <path d='M120 0v900M280 0v900M440 0v900M600 0v900'/>
      </g>
      <g fill='%23ffffff' fill-opacity='0.02'>
        <circle cx='240' cy='140' r='60'/>
        <circle cx='720' cy='320' r='80'/>
        <circle cx='1280' cy='680' r='90'/>
      </g>
      <g fill='none' stroke='%23ffffff' stroke-opacity='0.02' stroke-width='1'>
        <path d='M0 800 C 400 520 1200 260 1600 180'/>
        <path d='M0 650 C 300 430 1100 200 1600 150'/>
      </g>
    </svg>`
  );

  // ---------- HERO SLIDER ----------
  const slides = [
    {
      id: 1,
      title: 'Collaborate with Campus',
      subtitle: 'Events, posts, notes, and marketplace — all in one place.',
      actionLabel: 'Explore Events',
      action: goEvents,
      action2Label: 'Marketplace',
      action2: goShop,
      accent: 'from-sky-500 to-indigo-600',
    },
    {
      id: 2,
      title: 'Buy or Sell Notes',
      subtitle: 'Find study materials or list your own notes for sale easily.',
      actionLabel: 'Browse Notes',
      action: () => window.scrollTo({ top: document.querySelector('#notes-section')?.offsetTop - 80 || 0, behavior: 'smooth' }),
      action2Label: 'Add a Note',
      action2: openAddNote,
      accent: 'from-emerald-500 to-teal-600',
    },
    {
      id: 3,
      title: 'Connect with Faculty',
      subtitle: 'Filter faculty by department, view profiles, and message them.',
      actionLabel: 'View Faculty',
      action: () => document.querySelector('#faculty-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      action2Label: 'Start Chat',
      action2: () => openChatWith(contacts[0]),
      accent: 'from-violet-500 to-purple-600',
    },
  ];

  const [slideIndex, setSlideIndex] = useState(0);
  const sliderTimeout = useRef(null);

  useEffect(() => {
    // Auto-rotate slider every 6s
    sliderTimeout.current = setInterval(() => {
      setSlideIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(sliderTimeout.current);
  }, []);

  const prevSlide = () => setSlideIndex((i) => (i - 1 + slides.length) % slides.length);
  const nextSlide = () => setSlideIndex((i) => (i + 1) % slides.length);
  // ---------- END HERO SLIDER ----------

  // add helper to map accent gradients to border classes
  const statBorder = (colors) => {
    if (!colors) return 'border-l-4 border-slate-100';
    if (colors.includes('sky')) return 'border-l-4 border-sky-500';
    if (colors.includes('indigo')) return 'border-l-4 border-indigo-600';
    if (colors.includes('violet') || colors.includes('purple')) return 'border-l-4 border-violet-500';
    if (colors.includes('emerald') || colors.includes('green')) return 'border-l-4 border-emerald-500';
    if (colors.includes('amber') || colors.includes('orange')) return 'border-l-4 border-amber-500';
    return 'border-l-4 border-slate-100';
  };

  const { isDark } = useTheme();

  // Memoize theme-dependent classes and styles to avoid re-allocation on every render
  const themeClasses = useMemo(() => ({
    container: isDark ? 'bg-gray-950 text-white' : 'text-slate-900 bg-white',
    overlay: `absolute inset-0 pointer-events-none ${getOverlayClasses(isDark)}`,
    heroCard: `relative overflow-hidden rounded-2xl p-0 mb-8 shadow-lg border ring-1 ${getHeroCardClasses(isDark)}`,
    badge: `inline-flex items-center gap-3 px-3 py-1 rounded-full shadow-sm mb-3 ${isDark ? 'bg-gray-800/70' : 'bg-white/70'}`,
    labelText: `text-xs font-medium ${isDark ? 'text-gray-300' : 'text-slate-600'}`,
    titleText: `text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`,
    subtitleText: isDark ? 'text-gray-300' : 'text-slate-800 max-w-2xl',
    secondaryBtn: `px-4 py-2 rounded-lg border shadow-sm ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'border-slate-200 bg-white text-slate-900'}`,
    navButton: `rounded-full p-2 shadow-md border ${getNavButtonClasses(isDark)}`,
  }), [isDark]);

  // Memoize gradient backgrounds to avoid re-creation
  const gradients = useMemo(() => getGradientBackgrounds(isDark), [isDark]);

  return (
    <div
      className={`min-h-screen relative ${themeClasses.container}`}
      style={{
        backgroundImage: `${gradients.overlay}, url("data:image/svg+xml;utf8,${techSvg}")`,
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* subtle overlay to ensure content readability over the background */}
      <div className={themeClasses.overlay}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* HERO with slider */}
        <motion.div className={themeClasses.heroCard}>
          <div className="flex flex-col lg:flex-row items-stretch gap-0">
            {/* Slider area */}
            <div className="w-full lg:w-3/4 relative">
              {slides.map((s, idx) => {
                const active = idx === slideIndex;
                return (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, x: 40 }}
                    animate={active ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
                    transition={{ duration: 0.6 }}
                    className={`${active ? 'block' : 'hidden'} w-full h-56 md:h-72 lg:h-80 p-8`}
                    style={{
                      background: `${gradients.slide}, linear-gradient(90deg, var(--start), var(--end))`,
                    }}
                    // set css variables for gradient accent
                    css={{
                      ['--start']: '',
                      ['--end']: '',
                    }}
                  >
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        <div className={themeClasses.badge}>
                          <span className="w-3 h-3 rounded-full bg-gradient-to-br" style={{ backgroundImage: `linear-gradient(90deg, ${s.accent})` }}></span>
                          <span className={themeClasses.labelText}>Campus Connect</span>
                        </div>

                        <h2 className={themeClasses.titleText}>{s.title}</h2>
                        <p className={themeClasses.subtitleText}>{s.subtitle}</p>
                      </div>

                      <div className="mt-4 flex items-center gap-3 flex-wrap">
                        <button
                          onClick={s.action}
                          className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-sky-500 text-white px-4 py-2 rounded-lg shadow hover:from-indigo-700 hover:to-sky-600"
                        >
                          {s.actionLabel}
                        </button>
                        <button onClick={s.action2} className={`px-4 py-2 rounded-lg border shadow-sm ${themeClasses.secondaryBtn}`}>
                          {s.action2Label}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              {/* arrows */}
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                <button onClick={prevSlide} className={`rounded-full p-2 shadow-md border ${themeClasses.navButton}`}>
                  ‹
                </button>
              </div>
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10">
                <button onClick={nextSlide} className={`rounded-full p-2 shadow-md border ${themeClasses.navButton}`}>
                  ›
                </button>
              </div>
              {/* dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => setSlideIndex(i)}
                    className={`w-3 h-3 rounded-full ${i === slideIndex ? 'bg-indigo-600' : 'bg-slate-300'}`}
                  />
                ))}
              </div>
            </div>

            {/* Hero side panel: small feature list */}
            <div className="w-full lg:w-1/4 p-6 bg-gradient-to-b from-white/70 to-slate-50 border-l border-slate-100">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Dashboard Shortcuts</h3>
                <p className="text-sm text-slate-700">Quick links to the main features</p>
              </div>

              <div className="flex flex-col gap-3">
                <button onClick={handleOpenCreate} className="w-full text-left px-4 py-2 rounded-lg bg-indigo-600 text-white shadow-sm">Create Post</button>
                <button onClick={goEvents} className="w-full text-left px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-900">Events</button>
                <button onClick={() => document.querySelector('#notes-section')?.scrollIntoView({ behavior: 'smooth' })} className="w-full text-left px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-900">Notes</button>
                <button onClick={goShop} className="w-full text-left px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-900">Marketplace</button>
                <button onClick={() => document.querySelector('#faculty-section')?.scrollIntoView({ behavior: 'smooth' })} className="w-full text-left px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-900">Faculty</button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" variants={containerVariants} initial="hidden" animate="visible">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              onClick={() => handleStatClick(stat.title)}
              className={`bg-white rounded-xl shadow-sm p-6 cursor-pointer hover:shadow-lg transition-shadow border border-slate-100 ${statBorder(stat.color)}`}
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className={statIconBg(stat.color)}>{stat.icon}</div>
                  <div>
                    <p className="text-sm text-slate-800 font-semibold">{stat.title}</p>
                    <motion.div className="text-2xl font-bold text-slate-900 mt-1" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: idx * 0.08 }}>
                      {stat.value}
                    </motion.div>
                  </div>
                </div>

                <div className="text-xs text-slate-400">
                  <svg viewBox="0 0 24 8" className="w-24 h-6 text-slate-200">
                    <path d="M0 6 C 4 2, 8 7, 12 3 C 16 0, 20 7, 24 4" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main grid and sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Quick Actions */}
          <motion.div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 border-l-4 border-indigo-600" variants={cardVariants} initial="hidden" animate="visible">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-indigo-700">Quick Actions</h2>
              <p className="text-sm text-slate-600">Common tasks</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.button onClick={handleOpenCreate} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-3 justify-center bg-gradient-to-r from-sky-500 to-indigo-600 text-white px-4 py-3 rounded-lg shadow">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16M4 12h16" /></svg>
                New Post
              </motion.button>

              <motion.button onClick={goEvents} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-3 justify-center bg-white border border-slate-200 px-4 py-3 rounded-lg shadow-sm hover:bg-slate-50 text-slate-900">
                Browse Events
              </motion.button>

              <motion.button onClick={goShop} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-3 justify-center bg-white border border-slate-200 px-4 py-3 rounded-lg shadow-sm hover:bg-slate-50 text-slate-900">
                Marketplace
              </motion.button>

              <motion.button onClick={goGroups} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-3 justify-center bg-white border border-slate-200 px-4 py-3 rounded-lg shadow-sm hover:bg-slate-50 text-slate-900">
                Explore Groups
              </motion.button>
            </div>
          </motion.div>

          {/* Profile summary */}
          <motion.div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 border-l-4 border-indigo-600" variants={cardVariants} initial="hidden" animate="visible">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-indigo-700">Profile</h2>
              <div className="text-right">
                <p className="text-sm text-slate-600">Manage account</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-slate-700 font-medium">Name</span>
                <span className="text-slate-900 font-semibold">{user?.name ?? '—'}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-slate-700 font-medium">Email</span>
                <span className="text-slate-900 font-semibold">{user?.email ?? '—'}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-slate-700 font-medium">Role</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800 capitalize">{user?.role ?? '—'}</span>
              </div>

              <div className="flex justify-between items-center py-2">
                <span className="text-slate-700 font-medium">Member Since</span>
                <span className="text-slate-900 font-semibold">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</span>
              </div>

              <div className="pt-3">
                <motion.button onClick={goProfile} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="py-2 px-4 bg-indigo-600 text-white rounded-md shadow-sm">
                  Edit Profile
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3-column features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Attendance */}
          <motion.div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 border-l-4 border-emerald-500" variants={cardVariants} initial="hidden" animate="visible">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-emerald-700">Attendance</h3>
              <span className="text-sm text-slate-600">{attendedCount}/{courses.length} Present</span>
            </div>

            <div className="space-y-3">
              {courses.map((c) => (
                <motion.div key={c.id} layout className="flex items-center justify-between gap-4 p-2 rounded-md border border-slate-100">
                  <div>
                    <div className="font-medium text-slate-900">{c.name}</div>
                    <div className="text-xs text-slate-700">{c.time}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleAttendance(c.id)}
                      className={`px-3 py-1 rounded-md text-sm ${c.status ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-50 text-slate-700 border border-slate-200'}`}
                    >
                      {c.status ? 'Present' : 'Mark Present'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex justify-between items-center">
              <button onClick={markAllPresent} className="px-3 py-2 bg-emerald-600 text-white rounded-md">Mark All Present</button>
              <button onClick={() => setCourses(initialCourses)} className="px-3 py-2 bg-slate-50 rounded-md">Reset</button>
            </div>
          </motion.div>

          {/* Chat */}
          <motion.div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 border-l-4 border-sky-500" variants={cardVariants} initial="hidden" animate="visible">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-sky-700">Chat</h3>
              <span className="text-sm text-slate-700">Quick messages</span>
            </div>

            <div className="space-y-3">
              {contacts.map((c) => {
                const lastMsg = (chatState[c.id] || []).slice(-1)[0];
                return (
                  <div key={c.id} className="flex items-center gap-3 p-2 rounded-md border border-slate-100 hover:bg-slate-50">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-sky-500 text-white flex items-center justify-center font-semibold">{c.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="font-medium text-slate-900">{c.name}</div>
                        <div className="text-xs text-slate-700">{lastMsg?.time ?? ''}</div>
                      </div>
                      <div className="text-xs text-slate-700 truncate">{lastMsg?.text ?? 'No messages yet'}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => openChatWith(c)} className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm">Open</button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4">
              <button onClick={() => openChatWith(contacts[0])} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Start Chat</button>
            </div>
          </motion.div>

          {/* Faculty */}
          <motion.div id="faculty-section" className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 border-l-4 border-violet-500" variants={cardVariants} initial="hidden" animate="visible">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-violet-900">Faculty</h3>
              <span className="text-sm text-slate-600">{faculty.length} Members</span>
            </div>

            <div className="mb-3 flex gap-2 flex-wrap">
              {uniqueDepts.map((d) => (
                <button key={d} className={`px-2 py-1 text-xs rounded-md ${deptFilter === d ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-700'}`} onClick={() => setDeptFilter(d)}>
                  {d}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredFaculty.map((f) => (
                <div key={f.id} className="flex items-center gap-3 p-2 rounded-md border border-slate-100 hover:bg-slate-50">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-600 to-indigo-600 text-white flex items-center justify-center font-semibold">{f.name.split(' ').map(n => n[0]).slice(0,2).join('')}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-slate-900">{f.name}</div>
                    <div className="text-xs text-slate-700">{f.dept}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button onClick={() => viewFaculty(f)} className="px-3 py-1 bg-white border border-slate-200 rounded-md text-sm">Profile</button>
                    <button onClick={() => openChatWith({ id: f.id, name: f.name, avatar: f.name.charAt(0).toUpperCase() })} className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm">Contact</button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* SHOP / Marketplace Section (replaces roommate) */}
        <motion.div id="shop-section" className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-slate-100 border-l-4 border-amber-500" initial="hidden" animate="visible" variants={cardVariants}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-semibold text-amber-900">Marketplace — Buy & Sell Student Items</h2>
              <p className="text-sm text-slate-800 max-w-xl mt-1">
                List items (books, electronics, furniture, stationery and more) for fellow students — buy, message sellers, and manage your listings from one place.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select value={shopFilter} onChange={(e) => setShopFilter(e.target.value)} className="text-sm p-2 border rounded-md bg-white">
                <option value="all">All Items</option>
                <option value="forSale">For Sale</option>
                <option value="myItems">My Items</option>
              </select>
              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="text-sm p-2 border rounded-md bg-white">
                {uniqueShopCategories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <button onClick={openAddItem} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Add Item</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredShopItems.map((item) => (
              <div key={item.id} className="border rounded-lg p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start gap-3">
                  <div className="w-20 h-20 bg-slate-100 rounded-md flex items-center justify-center overflow-hidden">
                    {/* show placeholder or image */}
                    {item.image ? <img src={item.image} alt={item.title} className="w-full h-full object-cover" /> : <div className="text-sm text-slate-600 px-2 font-medium">{item.category}</div>}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-slate-900">{item.title}</h3>
                      <div className="text-xs text-slate-600">{new Date(item.createdAt).toLocaleDateString()}</div>
                    </div>
                    <p className="text-sm text-slate-800 mt-1">{item.desc}</p>
                    <div className="mt-2 text-sm text-slate-900">Seller: <span className="font-medium">{item.sellerName}</span></div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="text-sm font-semibold text-slate-900">₹{item.price}</div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => openChatWith({ id: item.sellerId, name: item.sellerName, avatar: item.sellerName.charAt(0).toUpperCase() })} className="px-3 py-1 border rounded-md text-sm bg-white">Message</button>
                    {item.forSale && item.sellerId !== (user?.id ?? 999) && (
                      <button onClick={() => buyItem(item.id)} className="px-3 py-1 bg-emerald-600 text-white rounded-md text-sm">Buy</button>
                    )}
                    {item.sellerId === (user?.id ?? 999) && (
                      <>
                        <button onClick={() => toggleItemList(item.id)} className="px-3 py-1 bg-slate-50 rounded-md text-sm">{item.forSale ? 'Unlist' : 'List'}</button>
                        <button onClick={() => removeItem(item.id)} className="px-3 py-1 bg-red-50 text-red-600 rounded-md text-sm">Remove</button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {filteredShopItems.length === 0 && (
              <div className="col-span-full text-center text-slate-500 py-6">No items found.</div>
            )}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-slate-100 border-l-4 border-indigo-600" initial="hidden" animate="visible" variants={cardVariants}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-indigo-900">Recent Activity</h2>
            <p className="text-sm text-slate-700">Latest posts & events campus-wide</p>
          </div>

          <div className="space-y-4">
            <AnimatePresence>
              {recent.map((item, idx) => (
                <motion.div className={`flex items-center p-4 rounded-lg ${item.color === 'blue' ? 'bg-blue-50' : item.color === 'purple' ? 'bg-purple-50' : item.color === 'green' ? 'bg-green-50' : 'bg-teal-50'}`} key={item.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} transition={{ duration: 0.35, delay: idx * 0.04 }}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-xl mr-4 ${item.color === 'blue' ? 'bg-blue-500' : item.color === 'purple' ? 'bg-purple-500' : item.color === 'green' ? 'bg-green-500' : 'bg-teal-500'}`}>
                    {item.type === 'event' ? '📅' : item.type === 'message' ? '💬' : item.type === 'post' ? '✨' : '📌'}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="text-sm text-slate-700">{item.subtitle}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleViewActivity(item)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all">View</button>
                    {item.type === 'message' ? (
                      <button onClick={() => { handleReply(item.id); }} className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all">Reply</button>
                    ) : (
                      <button onClick={() => handleReply(item.id)} className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all">React</button>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Notes Marketplace */}
        <motion.div id="notes-section" className="bg-white rounded-xl shadow-sm p-6 mb-10 border border-slate-100 border-l-4 border-teal-500" initial="hidden" animate="visible" variants={cardVariants}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-teal-700">Notes Marketplace</h2>
            <div className="flex items-center gap-2">
              <select value={notesFilter} onChange={(e) => setNotesFilter(e.target.value)} className="text-sm p-2 border rounded-md bg-white">
                <option value="all">All Notes</option>
                <option value="forSale">For Sale</option>
                <option value="myNotes">My Notes</option>
              </select>
              <button onClick={openAddNote} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Add Note</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredNotes.map((n) => (
              <div key={n.id} className="border rounded-lg p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-900">{n.title}</h3>
                    <div className="text-xs text-slate-600">{new Date(n.createdAt).toLocaleDateString()}</div>
                  </div>
                  <p className="text-sm text-slate-800 mt-1">{n.subject}</p>
                  <p className="mt-2 text-sm text-slate-700 line-clamp-3">{n.content}</p>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="text-sm text-slate-600">By <span className="font-medium text-slate-900">{n.sellerName}</span></div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-semibold text-slate-900">₹{n.price}</div>
                    <button onClick={() => downloadNote(n)} className="px-3 py-1 border rounded-md text-sm bg-white">Download</button>
                    {n.forSale && n.sellerId !== (user?.id ?? 999) && (
                      <button onClick={() => buyNote(n.id)} className="px-3 py-1 bg-emerald-600 text-white rounded-md text-sm">Buy</button>
                    )}
                    {n.sellerId === (user?.id ?? 999) && (
                      <>
                        <button onClick={() => toggleSaleStatus(n.id)} className="px-3 py-1 bg-slate-50 rounded-md text-sm">{n.forSale ? 'Unlist' : 'List'}</button>
                        <button onClick={() => removeNote(n.id)} className="px-3 py-1 bg-red-50 text-red-600 rounded-md text-sm">Remove</button>
                      </>
                    )}
                  </div>
                </div>
                <div className="text-xs text-slate-500 mt-2">{n.downloads} downloads</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Create Post Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={() => setShowCreateModal(false)}></div>
            <motion.form onSubmit={(e) => { e.preventDefault(); if (!createText.trim()) return; const newActivity = { id: Date.now(), type: 'post', color: 'teal', title: createText.trim(), subtitle: 'Just now • Created from Dashboard', likes: 0, comments: 0 }; setRecent(prev => [newActivity, ...prev]); setCreateText(''); setShowCreateModal(false); }} initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} className="relative bg-white w-full max-w-lg rounded-xl shadow-lg p-6 z-10">
              <h3 className="text-lg font-semibold mb-2">Create a quick post</h3>
              <textarea value={createText} onChange={(e) => setCreateText(e.target.value)} placeholder="Share something with your campus..." className="w-full p-3 border border-slate-200 rounded-lg mb-3" rows="4" />
              <div className="flex justify-between items-center">
                <div className="text-sm text-slate-700">Posting as <span className="font-medium text-slate-800">{user?.name ?? 'You'}</span></div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setShowCreateModal(false)} className="px-3 py-2 border border-slate-200 rounded-md">Cancel</button>
                  <button disabled={!createText.trim()} type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md disabled:opacity-70">Post</button>
                </div>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Modal */}
      <AnimatePresence>
        {chatOpen && activeContact && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={closeChat}></div>
            <motion.div initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} className="relative bg-white w-full max-w-md rounded-xl shadow-lg p-4 z-10">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-sky-500 text-white flex items-center justify-center font-semibold">{activeContact.avatar ?? activeContact.name.charAt(0)}</div>
                  <div>
                    <div className="font-semibold">{activeContact.name}</div>
                    <div className="text-xs text-slate-700">Online</div>
                  </div>
                </div>
                <button onClick={closeChat} className="text-slate-400">✕</button>
              </div>

              <div className="mt-4 max-h-64 overflow-y-auto space-y-2">
                {(chatState[activeContact.id] || []).map((m, idx) => (
                  <div key={idx} className={`p-2 rounded-md ${m.from === 'me' ? 'bg-indigo-600 text-white self-end mr-2' : 'bg-slate-100 text-slate-800 ml-2'}`}>
                    <div className="text-sm">{m.text}</div>
                    <div className="text-xs mt-1 opacity-80">{m.time}</div>
                  </div>
                ))}
              </div>
                
              <div className="mt-3 flex gap-2">
                <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} className="flex-1 p-2 border border-slate-200 rounded-md" placeholder="Write a message..." />
                <button onClick={sendChat} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Send</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Faculty Profile Modal */}
      <AnimatePresence>
        {facultyOpen && selectedFaculty && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={closeFaculty}></div>
            <motion.div initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} className="relative bg-white w-full max-w-md rounded-xl shadow-lg p-6 z-10">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{selectedFaculty.name}</h3>
                  <p className="text-sm text-slate-600">{selectedFaculty.dept}</p>
                </div>
                <button onClick={closeFaculty} className="text-slate-400">✕</button>
              </div>

              <div className="mt-4 space-y-3 text-sm text-slate-700">
                <div><strong>Email:</strong> <span className="text-slate-800">{selectedFaculty.email}</span></div>
                <div><strong>Office:</strong> {selectedFaculty.office}</div>
                <div>To contact, click the Contact button to start an in-app chat.</div>
              </div>

              <div className="mt-4 flex gap-2">
                <button onClick={() => { openChatWith({ id: selectedFaculty.id, name: selectedFaculty.name, avatar: selectedFaculty.name.charAt(0) }); closeFaculty(); }} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Contact</button>
                <button onClick={closeFaculty} className="px-3 py-2 border border-slate-200 rounded-md">Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Note Modal */}
      <AnimatePresence>
        {showAddNote && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={closeAddNote}></div>
            <motion.form onSubmit={submitAddNote} initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} className="relative bg-white w-full max-w-lg rounded-xl shadow-lg p-6 z-10">
              <h3 className="text-lg font-semibold mb-2">Add a Note</h3>
              <div className="grid grid-cols-1 gap-2 mb-2">
                <input name="title" placeholder="Title" value={noteForm.title} onChange={handleNoteFormChange} className="p-2 border rounded-md" />
                <input name="subject" placeholder="Subject" value={noteForm.subject} onChange={handleNoteFormChange} className="p-2 border rounded-md" />
                <input name="fileName" placeholder="File name (optional)" value={noteForm.fileName} onChange={handleNoteFormChange} className="p-2 border rounded-md" />
                <input name="price" placeholder="Price (0 for free)" value={noteForm.price} onChange={handleNoteFormChange} type="number" min={0} className="p-2 border rounded-md" />
                <textarea name="content" rows="4" placeholder="Note content or summary" value={noteForm.content} onChange={handleNoteFormChange} className="p-2 border rounded-md" />
              </div>

              <div className="flex justify-end gap-2">
                <button type="button" onClick={closeAddNote} className="px-3 py-2 border rounded-md">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Add Note</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Item Modal (Shop) */}
      <AnimatePresence>
        {showAddItem && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={closeAddItem}></div>
            <motion.form onSubmit={submitAddItem} initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} className="relative bg-white w-full max-w-lg rounded-xl shadow-lg p-6 z-10">
              <h3 className="text-lg font-semibold mb-2">Add Marketplace Item</h3>
              <div className="grid grid-cols-1 gap-2 mb-2">
                <input name="title" placeholder="Title" value={itemForm.title} onChange={handleItemFormChange} className="p-2 border rounded-md" />
                <textarea name="desc" placeholder="Description" value={itemForm.desc} onChange={handleItemFormChange} className="p-2 border rounded-md" rows={3} />
                <input name="image" placeholder="Image URL (optional)" value={itemForm.image} onChange={handleItemFormChange} className="p-2 border rounded-md" />
                <input name="price" placeholder="Price (₹)" value={itemForm.price} onChange={handleItemFormChange} type="number" min={0} className="p-2 border rounded-md" />
                <input name="category" placeholder="Category (e.g., Books, Electronics)" value={itemForm.category} onChange={handleItemFormChange} className="p-2 border rounded-md" />
              </div>

              <div className="flex justify-end gap-2">
                <button type="button" onClick={closeAddItem} className="px-3 py-2 border rounded-md">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Add Item</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;