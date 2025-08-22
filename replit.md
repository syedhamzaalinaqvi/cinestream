# Overview

CineStream is a comprehensive Netflix-style movie and TV show review website built with vanilla HTML, CSS, and JavaScript. The application provides users with a modern, dark-themed interface to browse popular movies, trending TV shows, search for content, and view detailed information including trailers, cast, budget/revenue data, and similar recommendations. The project integrates with The Movie Database (TMDb) API to fetch real-time movie and TV show data, displaying it in an engaging, responsive card-based layout with enhanced navigation and mobile support.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The application follows a simple client-side architecture using vanilla JavaScript with a class-based approach:

- **Main Application Class**: `MovieApp` class handles all application logic including navigation, search, and API interactions for both movies and TV shows
- **Multi-page Structure**: Uses separate HTML files for main browsing (`index.html`) and content details (`movie.html`) which handles both movies and TV shows
- **Enhanced Navigation**: Dropdown menu system with separate categories for Movies (Popular, Top Rated, Upcoming, Now Playing) and TV Shows (Popular, Top Rated, On TV, Airing Today)
- **Mobile-Responsive Design**: Collapsible mobile menu with touch-friendly navigation and responsive dropdown system
- **Component-based UI**: Modular CSS structure with reusable components for content cards, navigation, loading states, and metadata display
- **Event-driven Architecture**: Implements event listeners for user interactions like search, navigation, content selection, and mobile menu toggling
- **Mixed Content Support**: Unified search functionality that combines movies and TV shows in results with appropriate content type badges

## Styling and UI Framework
- **CSS-only Styling**: No external frameworks, uses custom CSS with CSS Grid and Flexbox for responsive layouts
- **Dark Theme Design**: Netflix-inspired black and red color scheme with glassmorphism effects
- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop
- **Google Fonts Integration**: Uses Poppins font family for modern typography
- **Font Awesome Icons**: Integrated for consistent iconography throughout the application

## Data Management
- **Client-side State Management**: Simple JavaScript object-based state management within the MovieApp class
- **Local Storage**: Browser's local storage used for caching and user preferences
- **Dynamic Content Loading**: Real-time content updates without page refreshes using DOM manipulation
- **Search Debouncing**: Implements search delay to optimize API calls and improve user experience

## Error Handling and User Experience
- **Loading States**: Spinner animations and loading indicators during API calls
- **Error Boundaries**: Graceful error handling with user-friendly error messages
- **Retry Mechanisms**: User can retry failed requests with dedicated retry buttons
- **Progressive Enhancement**: Core functionality works without JavaScript, enhanced with JS features

# External Dependencies

## Core APIs
- **The Movie Database (TMDb) API**: Primary data source for all movie information
  - Movie listings (popular, top-rated, upcoming)
  - Movie details, cast, and crew information
  - Movie trailers and videos
  - Similar movie recommendations
  - Movie search functionality
  - High-quality poster and backdrop images

## Third-party Services
- **Google Fonts API**: Poppins font family for typography
- **Font Awesome CDN**: Icon library for UI elements
- **Placeholder Image Service**: Via.placeholder.com for missing movie posters and profile images

## External Integrations
- **YouTube Integration**: Embedded trailers using YouTube video IDs from TMDb
- **Ad Network Integration**: Configurable external ad links for monetization (placeholder implementation)
- **Image CDN**: TMDb's image delivery network for optimized movie posters and backdrops

## Configuration Management
- **API Configuration**: Centralized configuration in `config.js` for API keys, endpoints, and application settings
- **Environment Variables**: API key and external service URLs are configurable
- **Image Size Management**: Multiple image resolution options for different screen sizes and use cases