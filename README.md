# TaskFlow Pro

A Progressive Web App (PWA) task manager built with React, TypeScript, and Material-UI, featuring comprehensive offline support, background sync, push notifications, and modern PWA capabilities.

## Features

### Core Functionality
- ✅ Task management with priorities, due dates, and project organization
- ✅ Project management with color coding
- ✅ Mobile-first responsive design with touch-friendly 44px buttons
- ✅ Dark/light theme toggle with localStorage persistence

### PWA Features
- ✅ **Service Worker** with Workbox and multiple caching strategies:
  - Precache app shell (HTML/CSS/JS)
  - Network-first for API calls
  - Cache-first for static assets
  - Stale-while-revalidate for user avatars
  - Custom offline.html fallback page

- ✅ **IndexedDB** database with idb library:
  - Tables for Tasks, Projects, Users, and SyncQueue
  - Transaction support and migration versioning
  - Relationships and indexes

- ✅ **Custom Install Promotion**:
  - Triggers after 3+ completed tasks or 60+ seconds of engagement
  - Material-UI snackbar with install benefits
  - Conversion rate tracking

- ✅ **Background Sync**:
  - Queues user actions in IndexedDB when offline
  - Automatic retry with exponential backoff
  - Sync status indicators in UI
  - Last-write-wins conflict resolution

- ✅ **Push Notifications**:
  - Ethical permission flow (value explanation → timing preference → permission request)
  - Scheduled notifications support
  - Notification categories with separate toggles
  - One-click unsubscribe

- ✅ **Web App Manifest**:
  - 192px and 512px icons for Android and iOS
  - Splash screens for different device sizes
  - App shortcuts for "New Task" and "Today's Tasks"
  - Standalone display mode with theme colors

- ✅ **Core Web Vitals Optimization**:
  - Critical CSS inlining for above-fold content
  - React.lazy() code splitting by route
  - Image optimization with WebP format and fallbacks
  - Virtualized task lists for performance
  - CLS prevention with reserved image dimensions

- ✅ **Feature Detection & Progressive Enhancement**:
  - Checks for Service Worker, Background Sync, and Push API support
  - Loads polyfills only when needed
  - Graceful fallbacks for iOS limitations
  - Capability-based UI enhancements

- ✅ **Security Implementation**:
  - HTTPS enforcement in production
  - Content Security Policy headers
  - Service Worker scope restriction
  - Input sanitization for task content
  - Secure API communication ready for JWT tokens

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Project Structure

```
taskflow-pro/
├── public/
│   ├── sw.js              # Service Worker
│   ├── offline.html       # Offline fallback page
│   ├── manifest.webmanifest
│   └── icons/            # PWA icons (192px, 512px)
├── src/
│   ├── components/        # React components
│   ├── contexts/         # React contexts (Theme, Sync)
│   ├── db/               # IndexedDB database setup
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Page components
│   ├── utils/            # Utility functions
│   ├── App.tsx           # Main app component
│   └── main.tsx          # Entry point
├── index.html
├── vite.config.ts        # Vite configuration with PWA plugin
└── package.json
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari 14+ (with some limitations on iOS)
- Mobile browsers (Chrome, Safari, Samsung Internet)

## Development Notes

### Service Worker
The service worker is automatically registered on app load. It handles:
- App shell precaching
- API request caching with network-first strategy
- Background sync for offline actions
- Push notification handling

### IndexedDB
The database schema includes:
- **Tasks**: title, description, priority, dueDate, projectId, userId
- **Projects**: name, description, color, userId
- **Users**: name, email, avatar
- **SyncQueue**: queued operations for background sync

### Theme
Theme preference is stored in localStorage and persists across sessions. The theme toggle is accessible from the app bar.

### Install Prompt
The install prompt appears after:
- User completes 3+ tasks, OR
- User has 60+ seconds of engagement time

### Notifications
The notification flow follows an ethical pattern:
1. Value explanation modal
2. Timing preference selection
3. Native permission request
4. Category toggles in settings

## Production Deployment

1. Build the application:
```bash
npm run build
```

2. Deploy the `dist` folder to a static hosting service (Vercel, Netlify, etc.)

3. Ensure HTTPS is enabled (required for PWA features)

4. Update API endpoints in the code for production

5. Generate and add PWA icons:
   - 192x192 PNG
   - 512x512 PNG (maskable)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

