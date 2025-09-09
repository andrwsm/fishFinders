# Fish Finders - Development Guide

## 🏗️ Project Structure

This React Native Expo app has been organized into clear frontend and backend layers for scalable development.

### 📱 Frontend Structure (`/frontend`)

```
frontend/
├── screens/           # Individual page components
│   ├── HomeScreen.tsx     # Main landing screen with Fish Finders branding
│   └── ExploreScreen.tsx  # Fish-finding features and discovery tools
├── components/        # Reusable UI elements (copied from original /components)
│   ├── Collapsible.tsx
│   ├── ExternalLink.tsx
│   ├── HapticTab.tsx
│   ├── HelloWave.tsx
│   ├── ParallaxScrollView.tsx
│   ├── ThemedText.tsx
│   ├── ThemedView.tsx
│   └── ui/               # UI-specific components
└── navigation/        # Navigation setup and configuration
    └── TabNavigator.tsx  # Main tab navigation configuration
```

### 🔧 Backend Structure (`/backend`)

```
backend/
├── index.js           # Express.js server entry point
├── package.json       # Backend dependencies and scripts
├── routes/            # API route definitions (placeholder)
│   └── index.js
├── controllers/       # Business logic handlers (placeholder)
│   └── index.js
└── services/          # Reusable business logic and integrations (placeholder)
    └── index.js
```

## 🎣 Current Features

### Home Screen
- **Fish Finders** title prominently displayed
- Welcome message and app introduction
- Feature preview with fishing-focused content
- Parallax scrolling header with branding colors

### Explore Screen
- Placeholder for future fish-finding features
- Interactive preview of planned functionality:
  - 🗺️ Interactive fishing map
  - 🎣 Fishing spot discovery
  - 📊 Fishing analytics
  - 👥 Community features
- Development roadmap information

### Navigation
- Bottom tab navigation with haptic feedback
- Theme-aware styling (light/dark mode support)
- Custom icons: house for Home, map for Explore
- Platform-specific blur effects on iOS

## 🚀 Getting Started

### Frontend Development
1. The main app entry points are in `/app/(tabs)/`
2. Actual screen components are in `/frontend/screens/`
3. Reusable components are in `/frontend/components/`
4. All imports use the `@/frontend/` path alias

### Backend Development
1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Server runs on `http://localhost:3000`
4. Health check available at `/health`

## 📋 Development Roadmap

### Immediate Next Steps
1. **API Integration**: Connect frontend to backend endpoints
2. **Database Setup**: Add database configuration and models
3. **User Authentication**: Implement user login/registration
4. **GPS Integration**: Add location services for fishing spots

### Feature Development Pipeline
1. **Interactive Map**: Fishing spot visualization
2. **Spot Discovery**: Search and filter functionality
3. **User Profiles**: Personal fishing logs and statistics
4. **Community Features**: Social interactions and sharing
5. **Real-time Data**: Weather and fishing conditions

## 🔗 File Organization Guidelines

### Adding New Screens
1. Create screen component in `/frontend/screens/`
2. Add route entry point in `/app/(tabs)/` or `/app/`
3. Update navigation configuration if needed

### Adding New Components
1. Reusable UI components go in `/frontend/components/`
2. Screen-specific components can be co-located with screens
3. Use clear, descriptive component names

### Backend API Development
1. Create route files in `/backend/routes/`
2. Implement business logic in `/backend/controllers/`
3. Add reusable services in `/backend/services/`
4. Update main `/backend/index.js` to mount new routes

## 🎨 Code Style Guidelines

- **Components**: Use PascalCase (e.g., `HomeScreen`, `FishingMap`)
- **Variables/Functions**: Use camelCase (e.g., `fishingSpots`, `getUserProfile`)
- **Comments**: Add only when necessary - code should be self-explanatory
- **Organization**: Keep components small and focused
- **Nesting**: Avoid deep nesting - extract components when needed

## 🧪 Testing Strategy

### Frontend Testing
- Unit tests for individual components
- Integration tests for navigation flows
- E2E tests for critical user journeys

### Backend Testing
- API endpoint testing
- Service layer unit tests
- Database integration tests

## 📦 Dependencies

### Frontend
- React Native with Expo framework
- Expo Router for navigation
- React Navigation for tab navigation
- Expo Vector Icons for UI icons

### Backend
- Express.js for API server
- CORS for cross-origin requests
- Morgan for HTTP request logging
- Nodemon for development auto-reload

---

## 🐟 Happy Fishing & Coding!

This structure provides a solid foundation for building out the Fish Finders app. Each layer is clearly separated, making it easy to develop, test, and maintain as the app grows in complexity.
