// Main application JavaScript for CineStream

class MovieApp {
    constructor() {
        this.currentCategory = 'popular';
        this.currentType = 'movie';
        this.searchTimeout = null;
        this.isLoading = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadContent(this.currentType, this.currentCategory);
    }

    setupEventListeners() {
        // Navigation links (both desktop and mobile)
        const navLinks = document.querySelectorAll('.nav-link[data-category], .dropdown-link[data-category]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleCategoryChange(e.target);
            });
        });

        // Mobile menu toggle
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const mobileNavMenu = document.getElementById('mobileNavMenu');
        
        if (mobileMenuToggle && mobileNavMenu) {
            mobileMenuToggle.addEventListener('click', () => {
                mobileNavMenu.classList.toggle('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            });
        }

        // Mobile dropdown toggles
        const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');
        mobileDropdownToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                const dropdown = toggle.closest('.dropdown');
                dropdown.classList.toggle('active');
            });
        });

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });

            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleSearch(e.target.value);
                }
            });
        }

        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                const query = searchInput.value.trim();
                this.handleSearch(query);
            });
        }

        // Retry button
        const retryBtn = document.getElementById('retryBtn');
        if (retryBtn) {
            retryBtn.addEventListener('click', () => {
                this.loadContent(this.currentType, this.currentCategory);
            });
        }
    }

    handleCategoryChange(clickedLink) {
        // Update active nav link
        document.querySelectorAll('.nav-link, .dropdown-link').forEach(link => {
            link.classList.remove('active');
        });
        clickedLink.classList.add('active');

        // Clear search
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = '';
        }

        // Close mobile menu
        const mobileNavMenu = document.getElementById('mobileNavMenu');
        if (mobileNavMenu) {
            mobileNavMenu.classList.remove('active');
            const mobileToggle = document.getElementById('mobileMenuToggle');
            if (mobileToggle) {
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }

        // Load new category
        const category = clickedLink.dataset.category;
        const type = clickedLink.dataset.type || 'movie';
        this.currentCategory = category;
        this.currentType = type;
        this.loadContent(type, category);
    }

    handleSearch(query) {
        clearTimeout(this.searchTimeout);
        
        if (query.trim() === '') {
            this.loadContent(this.currentType, this.currentCategory);
            return;
        }

        // Debounce search
        this.searchTimeout = setTimeout(() => {
            this.searchContent(query.trim());
        }, 500);
    }

    async loadContent(type, category) {
        if (this.isLoading) return;

        this.showLoading();
        this.hideError();
        this.hideNoResults();

        try {
            const endpoint = this.getEndpointForCategory(type, category);
            const response = await fetch(`${TMDB_BASE_URL}/${type}/${endpoint}?api_key=${TMDB_API_KEY}&page=1`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            this.renderContent(data.results, this.getCategoryTitle(type, category), type);
        } catch (error) {
            console.error(`Error loading ${type}:`, error);
            this.showError(`Failed to load ${type === 'movie' ? 'movies' : 'TV shows'}. Please check your internet connection and try again.`);
        } finally {
            this.hideLoading();
        }
    }

    async searchContent(query) {
        if (this.isLoading) return;

        this.showLoading();
        this.hideError();
        this.hideNoResults();

        try {
            // Search both movies and TV shows
            const [movieResponse, tvResponse] = await Promise.all([
                fetch(`${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=1`),
                fetch(`${TMDB_BASE_URL}/search/tv?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=1`)
            ]);
            
            if (!movieResponse.ok || !tvResponse.ok) {
                throw new Error('HTTP error during search');
            }

            const [movieData, tvData] = await Promise.all([
                movieResponse.json(),
                tvResponse.json()
            ]);
            
            // Combine and sort results by popularity
            const combinedResults = [
                ...movieData.results.map(item => ({ ...item, media_type: 'movie' })),
                ...tvData.results.map(item => ({ ...item, media_type: 'tv' }))
            ].sort((a, b) => b.popularity - a.popularity);
            
            if (combinedResults.length === 0) {
                this.showNoResults();
            } else {
                this.renderContent(combinedResults, `Search results for "${query}"`, 'mixed');
            }
        } catch (error) {
            console.error('Error searching content:', error);
            this.showError('Failed to search content. Please try again.');
        } finally {
            this.hideLoading();
        }
    }

    getEndpointForCategory(type, category) {
        const endpoints = {
            movie: {
                'popular': 'popular',
                'upcoming': 'upcoming',
                'top_rated': 'top_rated',
                'now_playing': 'now_playing'
            },
            tv: {
                'popular': 'popular',
                'top_rated': 'top_rated',
                'on_the_air': 'on_the_air',
                'airing_today': 'airing_today'
            }
        };
        return endpoints[type]?.[category] || 'popular';
    }

    getCategoryTitle(type, category) {
        const titles = {
            movie: {
                'popular': 'Popular Movies',
                'upcoming': 'Upcoming Movies',
                'top_rated': 'Top Rated Movies',
                'now_playing': 'Now Playing Movies'
            },
            tv: {
                'popular': 'Popular TV Shows',
                'top_rated': 'Top Rated TV Shows',
                'on_the_air': 'TV Shows On Air',
                'airing_today': 'TV Shows Airing Today'
            }
        };
        return titles[type]?.[category] || 'Popular Content';
    }

    renderContent(items, title, type) {
        const sectionTitle = document.getElementById('sectionTitle');
        const moviesGrid = document.getElementById('moviesGrid');
        
        if (sectionTitle) {
            sectionTitle.textContent = title;
        }

        if (!items || items.length === 0) {
            this.showNoResults();
            return;
        }

        moviesGrid.innerHTML = items.map(item => this.createContentCard(item, type)).join('');
    }

    createContentCard(item, type) {
        // Determine the content type (for mixed search results)
        const contentType = item.media_type || type || (item.title ? 'movie' : 'tv');
        
        const posterUrl = item.poster_path 
            ? `${TMDB_IMAGE_BASE_URL}/w500${item.poster_path}`
            : 'https://via.placeholder.com/500x750/333/fff?text=No+Poster';
        
        // Handle different date fields for movies vs TV shows
        const dateField = contentType === 'movie' ? item.release_date : item.first_air_date;
        const releaseYear = dateField 
            ? new Date(dateField).getFullYear() 
            : 'Unknown';
        
        const rating = item.vote_average ? item.vote_average.toFixed(1) : '0.0';
        const title = item.title || item.name;
        const contentIcon = contentType === 'movie' ? 'fas fa-film' : 'fas fa-tv';

        return `
            <div class="movie-card" data-id="${item.id}" data-type="${contentType}">
                <div class="movie-poster">
                    <img src="${posterUrl}" alt="${title}" loading="lazy">
                    <div class="content-type-badge">
                        <i class="${contentIcon}"></i>
                    </div>
                </div>
                <div class="movie-info">
                    <h3>${title}</h3>
                    <div class="movie-meta">
                        <span class="rating">
                            <i class="fas fa-star"></i> ${rating}
                        </span>
                        <span class="year">${releaseYear}</span>
                    </div>
                    <button class="view-details-btn">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                </div>
            </div>
        `;
    }

    showLoading() {
        this.isLoading = true;
        document.getElementById('loadingSpinner').style.display = 'flex';
        document.getElementById('moviesSection').style.display = 'none';
    }

    hideLoading() {
        this.isLoading = false;
        document.getElementById('loadingSpinner').style.display = 'none';
        document.getElementById('moviesSection').style.display = 'block';
    }

    showError(message) {
        document.getElementById('errorText').textContent = message;
        document.getElementById('errorMessage').style.display = 'block';
        document.getElementById('moviesSection').style.display = 'none';
    }

    hideError() {
        document.getElementById('errorMessage').style.display = 'none';
    }

    showNoResults() {
        document.getElementById('noResults').style.display = 'block';
        document.getElementById('moviesSection').style.display = 'none';
    }

    hideNoResults() {
        document.getElementById('noResults').style.display = 'none';
    }
}

// Global function to view content details (movies or TV shows)
function viewContentDetails(contentId, contentType) {
    // For now, we'll redirect all to movie.html and handle TV shows there too
    window.location.href = `movie.html?id=${contentId}&type=${contentType}`;
}

// Trending Slider Class
class TrendingSlider {
    constructor() {
        this.currentIndex = 0;
        this.moviesPerView = this.getMoviesPerView();
        this.totalMovies = 0;
        this.trendingMovies = [];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadTrendingMovies();
        
        // Update movies per view on resize
        window.addEventListener('resize', () => {
            this.moviesPerView = this.getMoviesPerView();
            this.updateSliderPosition();
        });
    }

    getMoviesPerView() {
        const width = window.innerWidth;
        if (width <= 480) return 1;
        if (width <= 768) return 2;
        if (width <= 1024) return 3;
        return 4;
    }

    setupEventListeners() {
        const prevBtn = document.getElementById('trendingPrevBtn');
        const nextBtn = document.getElementById('trendingNextBtn');

        prevBtn?.addEventListener('click', () => this.prevSlide());
        nextBtn?.addEventListener('click', () => this.nextSlide());
    }

    async loadTrendingMovies() {
        try {
            const response = await fetch(`${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}&page=1`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            this.trendingMovies = data.results.slice(0, 12); // Get top 12 trending movies
            this.totalMovies = this.trendingMovies.length;
            this.renderTrendingSlider();
        } catch (error) {
            console.error('Error loading trending movies:', error);
            this.showError();
        }
    }

    renderTrendingSlider() {
        const slider = document.getElementById('trendingSlider');
        
        if (!slider) return;

        const slidesHTML = this.trendingMovies.map((movie, index) => {
            const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'TBA';
            const posterUrl = movie.poster_path ? 
                `${TMDB_IMAGE_BASE_URL}/w500${movie.poster_path}` : 
                'https://via.placeholder.com/500x750/333/fff?text=No+Poster';

            return `
                <div class="trending-card" onclick="window.location.href='movie.html?id=${movie.id}&type=movie'">
                    <div class="trending-card-image">
                        <img src="${posterUrl}" alt="${movie.title}" loading="lazy">
                        <div class="trending-badge">
                            <i class="fas fa-fire"></i>
                            #${index + 1}
                        </div>
                    </div>
                    <div class="trending-overlay">
                        <h3 class="trending-title">${movie.title}</h3>
                        <div class="trending-meta">
                            <span class="trending-year">${releaseYear}</span>
                            <div class="trending-rating">
                                <i class="fas fa-star"></i>
                                ${movie.vote_average ? movie.vote_average.toFixed(1) : '0.0'}
                            </div>
                        </div>
                        <p class="trending-overview">${movie.overview || 'No overview available.'}</p>
                    </div>
                </div>
            `;
        }).join('');

        slider.innerHTML = slidesHTML;
        this.updateSliderControls();
    }

    nextSlide() {
        const maxIndex = Math.max(0, this.totalMovies - this.moviesPerView);
        if (this.currentIndex < maxIndex) {
            this.currentIndex++;
            this.updateSliderPosition();
        }
    }

    prevSlide() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateSliderPosition();
        }
    }

    updateSliderPosition() {
        const slider = document.getElementById('trendingSlider');
        if (!slider) return;

        const cardWidth = 300; // Card width from CSS
        const gap = 24; // Gap between cards (1.5rem = 24px)
        const translateX = -(this.currentIndex * (cardWidth + gap));
        
        slider.style.transform = `translateX(${translateX}px)`;
        this.updateSliderControls();
    }

    updateSliderControls() {
        const prevBtn = document.getElementById('trendingPrevBtn');
        const nextBtn = document.getElementById('trendingNextBtn');

        if (prevBtn && nextBtn) {
            prevBtn.disabled = this.currentIndex === 0;
            nextBtn.disabled = this.currentIndex >= Math.max(0, this.totalMovies - this.moviesPerView);
        }
    }

    showError() {
        const slider = document.getElementById('trendingSlider');
        if (slider) {
            slider.innerHTML = `
                <div class="slider-loading">
                    <i class="fas fa-exclamation-triangle" style="color: #e50914; font-size: 2rem; margin-bottom: 1rem;"></i>
                    <h3>Failed to load trending movies</h3>
                    <p>Please check your connection and try refreshing the page.</p>
                </div>
            `;
        }
    }
}

// Initialize the app and setup global event handlers
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the movie app
    new MovieApp();
    
    // Initialize trending slider
    new TrendingSlider();
    
    // Add click event delegation for dynamically created content cards
    document.addEventListener('click', (e) => {
        const contentCard = e.target.closest('.movie-card');
        if (contentCard && !e.target.closest('.view-details-btn')) {
            const contentId = contentCard.dataset.id;
            const contentType = contentCard.dataset.type || 'movie';
            if (contentId) {
                e.preventDefault();
                e.stopPropagation();
                viewContentDetails(contentId, contentType);
            }
        }
        
        // Handle view details button clicks
        if (e.target.closest('.view-details-btn')) {
            const btn = e.target.closest('.view-details-btn');
            const contentCard = btn.closest('.movie-card');
            if (contentCard) {
                const contentId = contentCard.dataset.id;
                const contentType = contentCard.dataset.type || 'movie';
                if (contentId) {
                    e.preventDefault();
                    e.stopPropagation();
                    viewContentDetails(contentId, contentType);
                }
            }
        }
    });
});
