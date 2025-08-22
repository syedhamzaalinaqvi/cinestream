// TMDb API Configuration
const TMDB_API_KEY = '46d13701165988b5bb5fb4d123c0447e';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// API Endpoints
const ENDPOINTS = {
    MOVIE: {
        POPULAR: '/movie/popular',
        TOP_RATED: '/movie/top_rated',
        UPCOMING: '/movie/upcoming',
        NOW_PLAYING: '/movie/now_playing',
        DETAILS: '/movie',
        CREDITS: '/credits',
        VIDEOS: '/videos',
        SIMILAR: '/similar'
    },
    TV: {
        POPULAR: '/tv/popular',
        TOP_RATED: '/tv/top_rated',
        ON_THE_AIR: '/tv/on_the_air',
        AIRING_TODAY: '/tv/airing_today',
        DETAILS: '/tv',
        CREDITS: '/credits',
        VIDEOS: '/videos',
        SIMILAR: '/similar'
    },
    SEARCH: {
        MOVIE: '/search/movie',
        TV: '/search/tv',
        MULTI: '/search/multi'
    }
};

// Image sizes available from TMDb
const IMAGE_SIZES = {
    POSTER: {
        SMALL: 'w185',
        MEDIUM: 'w300',
        LARGE: 'w500',
        ORIGINAL: 'original'
    },
    BACKDROP: {
        SMALL: 'w300',
        MEDIUM: 'w780',
        LARGE: 'w1280',
        ORIGINAL: 'original'
    },
    PROFILE: {
        SMALL: 'w45',
        MEDIUM: 'w185',
        LARGE: 'h632',
        ORIGINAL: 'original'
    }
};

// Application configuration
const APP_CONFIG = {
    MOVIES_PER_PAGE: 20,
    SEARCH_DEBOUNCE_DELAY: 500,
    MAX_CAST_MEMBERS: 12,
    MAX_SIMILAR_MOVIES: 10,
    DEFAULT_POSTER_PLACEHOLDER: 'https://via.placeholder.com/500x750/333/fff?text=No+Poster',
    DEFAULT_PROFILE_PLACEHOLDER: 'https://via.placeholder.com/185x278/333/fff?text=No+Photo',
    
    // External ad link placeholder - Replace with your actual ad link
    DOWNLOAD_AD_LINK: 'https://example.com/your-ad-link-here'
};

// Error messages
const ERROR_MESSAGES = {
    NETWORK_ERROR: 'Network error. Please check your internet connection.',
    API_ERROR: 'Failed to fetch data from the movie database.',
    MOVIE_NOT_FOUND: 'Movie not found. It might have been removed or doesn\'t exist.',
    NO_RESULTS: 'No movies found matching your search.',
    GENERIC_ERROR: 'Something went wrong. Please try again later.'
};

// Success messages
const SUCCESS_MESSAGES = {
    MOVIES_LOADED: 'Movies loaded successfully',
    SEARCH_COMPLETED: 'Search completed'
};
