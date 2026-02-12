/* ═══════════════════════════════════════════════════════════════
   🎬 CINEBOX - Modern JavaScript Application
   ═══════════════════════════════════════════════════════════════ */

// ═══ CONFIGURATION ═══
const API_BASE = 'http://localhost:8080';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/original';
const PLACEHOLDER_POSTER = 'https://via.placeholder.com/200x300/1a1a2e/666666?text=Poster+Yoxdur';
const PLACEHOLDER_BACKDROP = 'https://via.placeholder.com/900x400/1a1a2e/e50914?text=CineBox';

// ═══ STATE MANAGEMENT ═══
const state = {
    user: null,
    token: localStorage.getItem('token'),
    currentPage: 'home',
    movies: [],
    watchlist: [],
    reviews: [],
    featuredMovie: null,
    isLoading: false
};

// ═══ ICONS (SVG) ═══
const icons = {
    play: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    plus: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    star: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    starEmpty: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    search: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
    close: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
    user: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
    logout: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>',
    list: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>',
    edit: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
    trash: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
    clock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    calendar: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
    film: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>',
    arrow: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
    movie: '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/></svg>'
};

// ═══ HELPER FUNCTIONS ═══
// Film verisi için poster URL'i al (tüm formatları destekler)
function getPosterUrl(movie) {
    const posterPath = movie.poster_path || movie.posterPath || movie.posterUrl;
    if (posterPath) {
        if (posterPath.startsWith('http')) {
            return posterPath;
        }
        return `${TMDB_IMAGE_BASE}${posterPath}`;
    }
    return PLACEHOLDER_POSTER;
}

// Film verisi için backdrop URL'i al
function getBackdropUrl(movie) {
    const backdropPath = movie.backdrop_path || movie.backdropPath;
    const posterPath = movie.poster_path || movie.posterPath || movie.posterUrl;
    
    if (backdropPath) {
        return `${TMDB_BACKDROP_BASE}${backdropPath}`;
    } else if (posterPath) {
        return `${TMDB_IMAGE_BASE}${posterPath}`;
    }
    return PLACEHOLDER_BACKDROP;
}

// Film verisi için rating al
function getRating(movie) {
    return movie.vote_average || movie.rating || 0;
}

// Film verisi için release date al
function getReleaseDate(movie) {
    return movie.release_date || movie.releaseDate || '';
}

// Film verisi için ID al
function getMovieId(movie) {
    return movie.id || movie.tmdbId;
}

// ═══ API HELPER ═══
const api = {
    async request(endpoint, options = {}) {
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };
        
        if (state.token) {
            headers['Authorization'] = `Bearer ${state.token}`;
        }
        
        try {
            const response = await fetch(`${API_BASE}${endpoint}`, {
                ...options,
                headers
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || data.error || 'Xəta baş verdi');
            }
            
            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },
    
    get(endpoint) {
        return this.request(endpoint);
    },
    
    post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: data ? JSON.stringify(data) : undefined
        });
    },
    
    delete(endpoint) {
        return this.request(endpoint, {
            method: 'DELETE'
        });
    }
};

// ═══ AUTH FUNCTIONS ═══
async function login(loginInput, password) {
    try {
        const data = await api.post('/auth/login', { login: loginInput, password });
        state.token = data.token;
        localStorage.setItem('token', data.token);
        await loadUserProfile();
        showToast('Uğurla daxil oldunuz!', 'success');
        navigate('home');
    } catch (error) {
        showToast(error.message, 'error');
        throw error;
    }
}

async function register(username, email, passwordHash) {
    try {
        await api.post('/auth/register', { username, email, passwordHash });
        showToast('Qeydiyyat uğurlu! İndi daxil ola bilərsiniz.', 'success');
        navigate('login');
    } catch (error) {
        showToast(error.message, 'error');
        throw error;
    }
}

function logout() {
    state.token = null;
    state.user = null;
    localStorage.removeItem('token');
    showToast('Çıxış edildi', 'success');
    navigate('home');
    render();
}

async function loadUserProfile() {
    if (!state.token) return;
    try {
        state.user = await api.get('/profile');
    } catch (error) {
        console.error('Profile load error:', error);
        logout();
    }
}

// ═══ MOVIE FUNCTIONS ═══
async function loadPopularMovies(page = 1) {
    try {
        const data = await api.get(`/movies/popular?page=${page}`);
        state.movies = data.results || [];
        if (state.movies.length > 0 && !state.featuredMovie) {
            state.featuredMovie = state.movies[0];
        }
        return state.movies;
    } catch (error) {
        console.error('Load movies error:', error);
        return [];
    }
}

async function searchMovies(query, page = 1) {
    try {
        const data = await api.get(`/movies/search?query=${encodeURIComponent(query)}&page=${page}`);
        return data.results || [];
    } catch (error) {
        console.error('Search error:', error);
        return [];
    }
}

async function getMovieDetails(tmdbId) {
    try {
        return await api.get(`/movies/details/${tmdbId}`);
    } catch (error) {
        console.error('Movie details error:', error);
        return null;
    }
}

async function getLocalMovies() {
    try {
        return await api.get('/movies/local');
    } catch (error) {
        console.error('Local movies error:', error);
        return [];
    }
}

// ═══ WATCHLIST FUNCTIONS ═══
async function loadWatchlist() {
    if (!state.token) return [];
    try {
        state.watchlist = await api.get('/watchlist');
        return state.watchlist;
    } catch (error) {
        console.error('Watchlist error:', error);
        return [];
    }
}

async function addToWatchlist(movieId) {
    try {
        await api.post(`/watchlist/add/${movieId}`);
        showToast('Watchlist\'ə əlavə edildi!', 'success');
        await loadWatchlist();
        render();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

async function removeFromWatchlist(movieId) {
    try {
        await api.delete(`/watchlist/${movieId}`);
        showToast('Watchlist\'dən silindi', 'success');
        await loadWatchlist();
        render();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

async function updateWatchlistStatus(movieId, status) {
    try {
        await api.put(`/watchlist/${movieId}/status?status=${status}`);
        showToast('Status yeniləndi!', 'success');
        await loadWatchlist();
        render();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

async function updateWatchlistRating(movieId, rating) {
    try {
        console.log('⭐ updateWatchlistRating çağrıldı, movieId:', movieId, 'rating:', rating);
        const response = await api.put(`/watchlist/${movieId}/rating?rating=${rating}`);
        console.log('⭐ API response:', response);
        showToast('Reytinq yeniləndi!', 'success');
        await loadWatchlist();
        console.log('⭐ Watchlist yüklendi, state.watchlist:', state.watchlist);
        render();  // ← Sayfa yeniden çizilsin
    } catch (error) {
        console.error('⭐ updateWatchlistRating HATA:', error);
        showToast(error.message, 'error');
    }
}

// ═══ REVIEW FUNCTIONS ═══
async function loadUserReviews() {
    if (!state.token) return [];
    try {
        state.reviews = await api.get('/review');
        return state.reviews;
    } catch (error) {
        console.error('Reviews error:', error);
        return [];
    }
}

async function addReview(movieId, rating, comment) {
    try {
        console.log('🎬 addReview API çağrısı:', { movieId, rating, comment });
        const response = await api.post(`/review/${movieId}/add`, { movieId, rating, comment });
        console.log('🎬 API response:', response);
        showToast('Rəy əlavə edildi!', 'success');
        
        // Watchlist'teki rating'i de güncelle (eğer film watchlist'te varsa)
        const watchlistItem = state.watchlist.find(w => w.movieId === movieId);
        if (watchlistItem) {
            console.log('🎬 Watchlist\'teki rating də yenilənir...');
            await api.put(`/watchlist/${movieId}/rating?rating=${rating}`);
            await loadWatchlist();
        }
        
        await loadUserReviews();
    } catch (error) {
        console.error('🎬 addReview HATA:', error);
        showToast(error.message, 'error');
    }
}

async function deleteReview(movieId) {
    try {
        await api.delete(`/review/${movieId}/delete`);
        showToast('Rəy silindi', 'success');
        await loadUserReviews();
        render();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

// ═══ NAVIGATION ═══
function navigate(page, data = null) {
    state.currentPage = page;
    state.pageData = data;
    window.history.pushState({ page, data }, '', `#${page}`);
    render();
    window.scrollTo(0, 0);
}

window.addEventListener('popstate', (e) => {
    if (e.state) {
        state.currentPage = e.state.page;
        state.pageData = e.state.data;
        render();
    }
});

// ═══ TOAST NOTIFICATIONS ═══
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${type === 'success' ? icons.check : icons.close}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">${icons.close}</button>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// ═══ MODAL ═══
async function openMovieModal(movieId) {
    const movie = await getMovieDetails(movieId);
    if (!movie) {
        showToast('Film tapılmadı', 'error');
        return;
    }
    
    // Local DB'deki filmi bul (yorumlar için)
    const localMovies = await getLocalMovies();
    const localMovie = localMovies.find(m => m.tmdbId === movieId);
    
    // Yorumları yükle (eğer local DB'de varsa)
    let reviews = [];
    if (localMovie) {
        reviews = await loadMovieReviews(localMovie.id);
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    
    const headerImageUrl = getBackdropUrl(movie);
    const rating = getRating(movie);
    const releaseDate = getReleaseDate(movie);
    
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <img src="${headerImageUrl}" alt="${movie.title}" class="modal-backdrop" onerror="this.src='${PLACEHOLDER_BACKDROP}'">
                <div class="modal-header-overlay"></div>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">${icons.close}</button>
            </div>
            <div class="modal-body">
                <h1 class="modal-title">${movie.title}</h1>
                <div class="modal-meta">
                    <div class="modal-meta-item">
                        ${icons.star}
                        <span>${rating ? rating.toFixed(1) : 'N/A'}</span>
                    </div>
                    <div class="modal-meta-item">
                        ${icons.calendar}
                        <span>${releaseDate || 'N/A'}</span>
                    </div>
                    ${movie.runtime ? `
                    <div class="modal-meta-item">
                        ${icons.clock}
                        <span>${movie.runtime} dəq</span>
                    </div>
                    ` : ''}
                </div>
                ${movie.genres?.length ? `
                <div class="modal-genres">
                    ${movie.genres.map(g => `<span class="genre-tag">${g.name}</span>`).join('')}
                </div>
                ` : ''}
                <p class="modal-overview">${movie.overview || 'Təsvir mövcud deyil.'}</p>
                <div class="modal-actions">
                    ${state.token ? `
                    <button class="btn btn-primary btn-play" onclick="addToWatchlistFromModal(${movie.id}); this.closest('.modal-overlay').remove();">
                        ${icons.plus}
                        Watchlist'ə Əlavə Et
                    </button>
                    <button class="btn btn-secondary" onclick="openReviewModal(${movie.id}, '${movie.title.replace(/'/g, "\\'")}'); this.closest('.modal-overlay').remove();">
                        ${icons.edit}
                        Rəy Yaz
                    </button>
                    ` : `
                    <button class="btn btn-primary" onclick="navigate('login'); this.closest('.modal-overlay').remove();">
                        Daxil Ol
                    </button>
                    `}
                </div>
                
                <!-- Yorumlar Bölümü -->
                ${reviews.length > 0 ? `
                <div class="modal-reviews" style="margin-top: 32px; border-top: 1px solid var(--border-color); padding-top: 24px;">
                    <h3 style="margin-bottom: 16px; color: var(--text-primary);">Rəylər (${reviews.length})</h3>
                    <div class="reviews-list" style="max-height: 300px; overflow-y: auto;">
                        ${reviews.map(review => `
                            <div class="modal-review-item" style="background: var(--bg-glass); padding: 16px; border-radius: var(--radius-md); margin-bottom: 12px;">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                                    <span style="font-weight: 600; color: var(--text-primary);">${review.username || 'İstifadəçi'}</span>
                                    <span style="color: var(--accent-secondary); font-weight: 600;">${icons.star} ${review.rating}/10</span>
                                </div>
                                <p style="color: var(--text-secondary); margin: 0; font-size: 14px;">${review.comment || ''}</p>
                                <span style="color: var(--text-muted); font-size: 12px; margin-top: 8px; display: block;">${review.createdAt ? new Date(review.createdAt).toLocaleDateString('az-AZ') : ''}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);
}

async function addToWatchlistFromModal(tmdbId) {
    const localMovies = await getLocalMovies();
    const movie = localMovies.find(m => m.tmdbId === tmdbId);
    if (movie) {
        await addToWatchlist(movie.id);
    } else {
        showToast('Film tapılmadı', 'error');
    }
}

function openReviewModal(movieId, movieTitle) {
    // Rating'i sıfırla
    selectedRating = 0;
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    
    modal.innerHTML = `
        <div class="modal" style="max-width: 500px;">
            <div class="modal-body" style="margin-top: 0; padding-top: 32px;">
                <button class="modal-close" style="position: absolute; top: 20px; right: 20px; background: var(--bg-glass);" onclick="this.closest('.modal-overlay').remove()">${icons.close}</button>
                <h2 class="modal-title" style="font-size: 24px;">Rəy Yaz</h2>
                <p style="color: var(--text-secondary); margin-bottom: 24px;">${movieTitle}</p>
                
                <div class="form-group">
                    <label class="form-label">Reytinq <span id="selected-rating-text" style="color: var(--accent-primary);">(seçilməyib)</span></label>
                    <div class="rating-stars" id="review-rating" style="font-size: 28px; display: flex; gap: 4px;">
                        ${[1,2,3,4,5,6,7,8,9,10].map(i => `
                            <div style="display: flex; flex-direction: column; align-items: center;">
                                <span class="rating-star" data-rating="${i}" onclick="setReviewRating(${i})" style="cursor: pointer;">${icons.starEmpty}</span>
                                <span style="font-size: 10px; color: var(--text-muted); margin-top: 2px;">${i}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Şərh</label>
                    <textarea id="review-comment" class="form-input" rows="4" placeholder="Fikirlərinizi yazın..."></textarea>
                </div>
                
                <button class="btn btn-primary auth-btn" onclick="submitReview(${movieId})">
                    Göndər
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

let selectedRating = 0;
function setReviewRating(rating) {
    console.log('🌟 setReviewRating çağrıldı, rating:', rating);
    selectedRating = rating;
    console.log('🌟 selectedRating şimdi:', selectedRating);
    
    const stars = document.querySelectorAll('#review-rating .rating-star');
    console.log('🌟 Bulunan yıldız sayısı:', stars.length);
    
    stars.forEach((star, i) => {
        star.innerHTML = i < rating ? icons.star : icons.starEmpty;
        star.classList.toggle('filled', i < rating);
    });
    // Seçilen rating'i göster
    const ratingText = document.getElementById('selected-rating-text');
    if (ratingText) {
        ratingText.textContent = `(${rating}/10)`;
        ratingText.style.color = 'var(--accent-primary)';
    }
}

async function submitReview(movieId) {
    console.log('📝 submitReview çağrıldı, movieId:', movieId, 'selectedRating:', selectedRating);
    
    // Rating seçilmemişse uyar
    if (selectedRating === 0) {
        showToast('Zəhmət olmasa reytinq seçin!', 'error');
        return;
    }
    
    const comment = document.getElementById('review-comment').value;
    const localMovies = await getLocalMovies();
    const movie = localMovies.find(m => m.tmdbId === movieId);
    
    console.log('📝 Local movie bulundu mu:', movie);
    
    if (movie) {
        console.log('📝 addReview çağrılıyor, movie.id:', movie.id, 'rating:', selectedRating);
        await addReview(movie.id, selectedRating, comment);
        document.querySelector('.modal-overlay').remove();
        render();  // Sayfayı yenile
    } else {
        showToast('Film tapılmadı', 'error');
    }
}

// Watchlist'ten yorum yazmak için (local DB id ile)
function openReviewModalForWatchlist(movieId, movieTitle) {
    // Rating'i sıfırla
    selectedRating = 0;
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    
    modal.innerHTML = `
        <div class="modal" style="max-width: 500px;">
            <div class="modal-body" style="margin-top: 0; padding-top: 32px;">
                <button class="modal-close" style="position: absolute; top: 20px; right: 20px; background: var(--bg-glass);" onclick="this.closest('.modal-overlay').remove()">${icons.close}</button>
                <h2 class="modal-title" style="font-size: 24px;">Rəy Yaz</h2>
                <p style="color: var(--text-secondary); margin-bottom: 24px;">${movieTitle}</p>
                
                <div class="form-group">
                    <label class="form-label">Reytinq <span id="selected-rating-text" style="color: var(--accent-primary);">(seçilməyib)</span></label>
                    <div class="rating-stars" id="review-rating" style="font-size: 28px; display: flex; gap: 4px;">
                        ${[1,2,3,4,5,6,7,8,9,10].map(i => `
                            <div style="display: flex; flex-direction: column; align-items: center;">
                                <span class="rating-star" data-rating="${i}" onclick="setReviewRating(${i})" style="cursor: pointer;">${icons.starEmpty}</span>
                                <span style="font-size: 10px; color: var(--text-muted); margin-top: 2px;">${i}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Şərh</label>
                    <textarea id="review-comment" class="form-input" rows="4" placeholder="Fikirlərinizi yazın..."></textarea>
                </div>
                
                <button class="btn btn-primary auth-btn" onclick="submitReviewDirect(${movieId})">
                    Göndər
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Watchlist'ten direkt yorum gönder (local DB id ile)
async function submitReviewDirect(movieId) {
    console.log('📝 submitReviewDirect çağrıldı, movieId:', movieId, 'selectedRating:', selectedRating);
    
    // Rating seçilmemişse uyar
    if (selectedRating === 0) {
        showToast('Zəhmət olmasa reytinq seçin!', 'error');
        return;
    }
    
    const comment = document.getElementById('review-comment').value;
    console.log('📝 Yorum gönderiliyor, rating:', selectedRating, 'comment:', comment);
    await addReview(movieId, selectedRating, comment);
    document.querySelector('.modal-overlay').remove();
    render();
}

// Filme ait tüm yorumları çek
async function loadMovieReviews(movieId) {
    try {
        const reviews = await api.get(`/review/${movieId}`);
        return reviews || [];
    } catch (error) {
        console.error('Reviews load error:', error);
        return [];
    }
}

// ═══ RENDER FUNCTIONS ═══
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        ${renderNavbar()}
        <main class="main-content">
            ${renderPage()}
        </main>
    `;
    
    attachEventListeners();
}

function renderNavbar() {
    return `
        <nav class="navbar" id="navbar">
            <div class="logo" onclick="navigate('home')">
                ${icons.movie}
                <span>CineBox</span>
            </div>
            
            <div class="nav-links">
                <a href="#" class="nav-link ${state.currentPage === 'home' ? 'active' : ''}" onclick="navigate('home'); return false;">Ana Səhifə</a>
                <a href="#" class="nav-link ${state.currentPage === 'movies' ? 'active' : ''}" onclick="navigate('movies'); return false;">Filmlər</a>
                ${state.token ? `
                <a href="#" class="nav-link ${state.currentPage === 'watchlist' ? 'active' : ''}" onclick="navigate('watchlist'); return false;">Watchlist</a>
                <a href="#" class="nav-link ${state.currentPage === 'reviews' ? 'active' : ''}" onclick="navigate('reviews'); return false;">Rəylərim</a>
                ` : ''}
            </div>
            
            <div class="search-container" id="search-container">
                <button class="search-btn" onclick="toggleSearch()">${icons.search}</button>
                <input type="text" class="search-input" id="search-input" placeholder="Film axtar..." onkeyup="handleSearch(event)">
            </div>
            
            <div class="auth-buttons">
                ${state.token && state.user ? `
                    <div class="user-menu">
                        <div class="user-avatar">${state.user.username?.charAt(0).toUpperCase() || 'U'}</div>
                        <div class="user-dropdown">
                            <div class="dropdown-item" onclick="navigate('profile')">
                                ${icons.user}
                                <span>Profil</span>
                            </div>
                            <div class="dropdown-item" onclick="navigate('watchlist')">
                                ${icons.list}
                                <span>Watchlist</span>
                            </div>
                            <div class="dropdown-divider"></div>
                            <div class="dropdown-item danger" onclick="logout()">
                                ${icons.logout}
                                <span>Çıxış</span>
                            </div>
                        </div>
                    </div>
                ` : `
                    <button class="btn btn-ghost" onclick="navigate('login')">Daxil Ol</button>
                    <button class="btn btn-primary" onclick="navigate('register')">Qeydiyyat</button>
                `}
            </div>
        </nav>
    `;
}

function renderPage() {
    switch (state.currentPage) {
        case 'home': return renderHomePage();
        case 'movies': return renderMoviesPage();
        case 'login': return renderLoginPage();
        case 'register': return renderRegisterPage();
        case 'watchlist': return renderWatchlistPage();
        case 'reviews': return renderReviewsPage();
        case 'profile': return renderProfilePage();
        case 'search': return renderSearchPage();
        default: return renderHomePage();
    }
}

function renderHomePage() {
    const featured = state.featuredMovie;
    const backdropUrl = featured ? getBackdropUrl(featured) : PLACEHOLDER_BACKDROP;
    
    return `
        ${featured ? `
        <section class="hero">
            <div class="hero-bg" style="background-image: url('${backdropUrl}')"></div>
            <div class="hero-overlay"></div>
            <div class="hero-content">
                <div class="hero-badge">${icons.star}<span>Populyar Film</span></div>
                <h1 class="hero-title">${featured.title}</h1>
                <p class="hero-description">${featured.overview?.substring(0, 200) || ''}...</p>
                <div class="hero-meta">
                    <div class="meta-item">${icons.star}<span>${getRating(featured).toFixed(1)}</span></div>
                    <div class="meta-item">${icons.calendar}<span>${getReleaseDate(featured)?.split('-')[0] || 'N/A'}</span></div>
                </div>
                <div class="hero-buttons">
                    <button class="btn btn-primary btn-play" onclick="openMovieModal(${getMovieId(featured)})">${icons.play} Ətraflı Bax</button>
                    ${state.token ? `<button class="btn btn-secondary" onclick="addToWatchlistFromModal(${getMovieId(featured)})">${icons.plus} Watchlist'ə Əlavə Et</button>` : ''}
                </div>
            </div>
        </section>
        ` : ''}
        
        <section class="section">
            <div class="section-header">
                <h2 class="section-title">Populyar Filmlər</h2>
                <a href="#" class="see-all" onclick="navigate('movies'); return false;">Hamısını Gör ${icons.arrow}</a>
            </div>
            <div class="movie-slider" id="movie-slider">
                ${state.movies.length ? state.movies.map(movie => renderMovieCard(movie)).join('') : renderSkeletons(6)}
            </div>
        </section>
    `;
}

function renderMoviesPage() {
    return `
        <div class="page-header">
            <h1 class="page-title">Filmlər</h1>
            <p class="page-subtitle">Bütün populyar filmləri kəşf edin</p>
        </div>
        <section class="section" style="padding-top: 0;">
            <div class="movie-grid" id="movies-grid">
                ${state.movies.length ? state.movies.map(movie => renderMovieCard(movie)).join('') : renderSkeletons(12)}
            </div>
        </section>
    `;
}

function renderMovieCard(movie) {
    const posterUrl = getPosterUrl(movie);
    const rating = getRating(movie);
    const releaseDate = getReleaseDate(movie);
    const movieId = getMovieId(movie);
    const isInWatchlist = state.watchlist.some(w => w.movieId === movieId || w.movieTmdbId === movieId);
    
    return `
        <div class="movie-card" onclick="openMovieModal(${movieId})">
            <div class="movie-poster">
                <img src="${posterUrl}" alt="${movie.title}" loading="lazy" onerror="this.src='${PLACEHOLDER_POSTER}'">
                <div class="movie-rating">${icons.star}<span>${rating ? rating.toFixed(1) : 'N/A'}</span></div>
                <div class="movie-overlay">
                    <div class="movie-actions">
                        <button class="movie-action-btn play" onclick="event.stopPropagation(); openMovieModal(${movieId})">${icons.play}</button>
                        ${state.token ? `<button class="movie-action-btn add ${isInWatchlist ? 'added' : ''}" onclick="event.stopPropagation(); ${isInWatchlist ? '' : `addToWatchlistFromModal(${movieId})`}">${isInWatchlist ? icons.check : icons.plus}</button>` : ''}
                    </div>
                </div>
            </div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta"><span>${releaseDate?.split('-')[0] || 'N/A'}</span></div>
            </div>
        </div>
    `;
}

function renderSkeletons(count) {
    return Array(count).fill(`
        <div class="movie-card">
            <div class="movie-poster skeleton" style="aspect-ratio: 2/3;"></div>
            <div class="movie-info">
                <div class="skeleton" style="height: 20px; width: 80%; margin-bottom: 8px;"></div>
                <div class="skeleton" style="height: 14px; width: 40%;"></div>
            </div>
        </div>
    `).join('');
}

function renderLoginPage() {
    return `
        <div class="auth-page">
            <div class="auth-container">
                <div class="auth-card">
                    <div class="auth-header">
                        <h1 class="auth-title">Xoş Gəldiniz</h1>
                        <p class="auth-subtitle">Hesabınıza daxil olun</p>
                    </div>
                    <form id="login-form" onsubmit="handleLogin(event)">
                        <div class="form-group">
                            <label class="form-label">Email və ya İstifadəçi adı</label>
                            <input type="text" class="form-input" id="login-email" placeholder="email@example.com" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Şifrə</label>
                            <input type="password" class="form-input" id="login-password" placeholder="••••••••" required>
                        </div>
                        <button type="submit" class="btn btn-primary auth-btn">Daxil Ol</button>
                    </form>
                    <div class="auth-footer">Hesabınız yoxdur? <a href="#" onclick="navigate('register'); return false;">Qeydiyyatdan keçin</a></div>
                </div>
            </div>
        </div>
    `;
}

function renderRegisterPage() {
    return `
        <div class="auth-page">
            <div class="auth-container">
                <div class="auth-card">
                    <div class="auth-header">
                        <h1 class="auth-title">Qeydiyyat</h1>
                        <p class="auth-subtitle">Yeni hesab yaradın</p>
                    </div>
                    <form id="register-form" onsubmit="handleRegister(event)">
                        <div class="form-group">
                            <label class="form-label">İstifadəçi adı</label>
                            <input type="text" class="form-input" id="register-username" placeholder="username" required minlength="4">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-input" id="register-email" placeholder="email@example.com" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Şifrə</label>
                            <input type="password" class="form-input" id="register-password" placeholder="••••••••" required minlength="6">
                        </div>
                        <button type="submit" class="btn btn-primary auth-btn">Qeydiyyat</button>
                    </form>
                    <div class="auth-footer">Artıq hesabınız var? <a href="#" onclick="navigate('login'); return false;">Daxil olun</a></div>
                </div>
            </div>
        </div>
    `;
}

function renderWatchlistPage() {
    if (!state.token) return renderAuthRequired();
    
    const statusCounts = {
        all: state.watchlist.length,
        WATCHING: state.watchlist.filter(w => w.status === 'WATCHING').length,
        WATCHED: state.watchlist.filter(w => w.status === 'WATCHED').length,
        PLAN_TO_WATCH: state.watchlist.filter(w => w.status === 'PLAN_TO_WATCH').length
    };
    
    return `
        <div class="page-header">
            <h1 class="page-title">Watchlist</h1>
            <p class="page-subtitle">${state.watchlist.length} film watchlist'inizdə</p>
        </div>
        <div class="status-tabs">
            <button class="status-tab active" onclick="filterWatchlist('all')">Hamısı <span class="count">${statusCounts.all}</span></button>
            <button class="status-tab" onclick="filterWatchlist('WATCHING')">İzləyirəm <span class="count">${statusCounts.WATCHING}</span></button>
            <button class="status-tab" onclick="filterWatchlist('WATCHED')">İzlədim <span class="count">${statusCounts.WATCHED}</span></button>
            <button class="status-tab" onclick="filterWatchlist('PLAN_TO_WATCH')">İzləyəcəm <span class="count">${statusCounts.PLAN_TO_WATCH}</span></button>
        </div>
        <section class="section" style="padding-top: 0;">
            <div id="watchlist-container">
                ${state.watchlist.length ? state.watchlist.map(item => renderWatchlistCard(item)).join('') : renderEmptyState('Watchlist boşdur', 'Filmləri watchlist\'ə əlavə edin')}
            </div>
        </section>
    `;
}

function renderWatchlistCard(item) {
    const posterUrl = item.moviePosterPath ? `${TMDB_IMAGE_BASE}${item.moviePosterPath}` : PLACEHOLDER_POSTER;
    
    return `
        <div class="watchlist-card">
            <img src="${posterUrl}" alt="${item.movieTitle}" class="watchlist-poster" 
                 onerror="this.src='${PLACEHOLDER_POSTER}'" 
                 onclick="openMovieModal(${item.tmdbId})" 
                 style="cursor: pointer;" 
                 title="Detallara bax">
            <div class="watchlist-content">
                <h3 class="watchlist-title" onclick="openMovieModal(${item.tmdbId})" style="cursor: pointer;" title="Detallara bax">${item.movieTitle}</h3>
                <span class="watchlist-status ${item.status?.toLowerCase()}">${getStatusText(item.status)}</span>
                <div class="watchlist-rating">
                    <span>Reytinqiniz:</span>
                    <div class="rating-stars" style="display: flex; gap: 2px;">
                        ${[1,2,3,4,5,6,7,8,9,10].map(i => `
                            <div style="display: flex; flex-direction: column; align-items: center;">
                                <span class="rating-star ${i <= (item.userRating || 0) ? 'filled' : ''}" onclick="updateWatchlistRating(${item.movieId}, ${i})" style="cursor: pointer; font-size: 16px;">${i <= (item.userRating || 0) ? icons.star : icons.starEmpty}</span>
                                <span style="font-size: 8px; color: var(--text-muted);">${i}</span>
                            </div>
                        `).join('')}
                    </div>
                    <span>${item.userRating || '-'}/10</span>
                </div>
            </div>
            <div class="watchlist-actions">
                <select class="form-input" style="width: auto;" onchange="updateWatchlistStatus(${item.movieId}, this.value)">
                    <option value="PLAN_TO_WATCH" ${item.status === 'PLAN_TO_WATCH' ? 'selected' : ''}>İzləyəcəm</option>
                    <option value="WATCHING" ${item.status === 'WATCHING' ? 'selected' : ''}>İzləyirəm</option>
                    <option value="WATCHED" ${item.status === 'WATCHED' ? 'selected' : ''}>İzlədim</option>
                </select>
                <button class="btn btn-ghost" style="padding: 10px; color: var(--accent-secondary);" onclick="openReviewModalForWatchlist(${item.movieId}, '${item.movieTitle.replace(/'/g, "\\'")}')" title="Rəy yaz">${icons.edit}</button>
                <button class="btn btn-ghost" style="padding: 10px; color: var(--accent-primary);" onclick="removeFromWatchlist(${item.movieId})" title="Sil">${icons.trash}</button>
            </div>
        </div>
    `;
}

function getStatusText(status) {
    const texts = { 'WATCHING': 'İzləyirəm', 'WATCHED': 'İzlədim', 'PLAN_TO_WATCH': 'İzləyəcəm' };
    return texts[status] || status;
}

function filterWatchlist(status) {
    document.querySelectorAll('.status-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    const container = document.getElementById('watchlist-container');
    const filtered = status === 'all' ? state.watchlist : state.watchlist.filter(w => w.status === status);
    container.innerHTML = filtered.length ? filtered.map(item => renderWatchlistCard(item)).join('') : renderEmptyState('Bu kategoriyada film yoxdur', '');
}

function renderReviewsPage() {
    if (!state.token) return renderAuthRequired();
    return `
        <div class="page-header">
            <h1 class="page-title">Rəylərim</h1>
            <p class="page-subtitle">${state.reviews.length} rəy yazmısınız</p>
        </div>
        <section class="section" style="padding-top: 0;">
            ${state.reviews.length ? state.reviews.map(review => renderReviewCard(review)).join('') : renderEmptyState('Hələ rəy yazmamısınız', 'Filmlərə rəy yazın')}
        </section>
    `;
}

function renderReviewCard(review) {
    return `
        <div class="review-card">
            <div class="review-header">
                <div class="review-user">
                    <div class="review-avatar">${state.user?.username?.charAt(0).toUpperCase() || 'U'}</div>
                    <div class="review-user-info">
                        <h4>${review.movieTitle || 'Film'}</h4>
                        <span class="review-date">${review.createdAt ? new Date(review.createdAt).toLocaleDateString('az-AZ') : ''}</span>
                    </div>
                </div>
                <div class="review-rating">${icons.star}<span>${review.rating}/10</span></div>
            </div>
            <p class="review-content">${review.comment || 'Şərh yoxdur'}</p>
            <div style="display: flex; gap: 12px; margin-top: 16px;">
                <button class="btn btn-ghost" style="padding: 8px 16px; font-size: 13px;" onclick="deleteReview(${review.movieId})">${icons.trash} Sil</button>
            </div>
        </div>
    `;
}

function renderProfilePage() {
    if (!state.token || !state.user) return renderAuthRequired();
    return `
        <div class="profile-header">
            <div class="profile-avatar-large">${state.user.username?.charAt(0).toUpperCase() || 'U'}</div>
            <div class="profile-info">
                <h1>${state.user.username}</h1>
                <p>${state.user.email || ''}</p>
                <div class="profile-stats">
                    <div class="stat-item"><div class="stat-value">${state.watchlist.length}</div><div class="stat-label">Watchlist</div></div>
                    <div class="stat-item"><div class="stat-value">${state.reviews.length}</div><div class="stat-label">Rəylər</div></div>
                    <div class="stat-item"><div class="stat-value">${state.watchlist.filter(w => w.status === 'WATCHED').length}</div><div class="stat-label">İzlənilən</div></div>
                </div>
            </div>
        </div>
        <section class="section">
            <div class="section-header"><h2 class="section-title">Hesab Parametrləri</h2></div>
            <div class="auth-card" style="max-width: 500px;">
                <form onsubmit="handleProfileUpdate(event)">
                    <div class="form-group">
                        <label class="form-label">İstifadəçi adı</label>
                        <input type="text" class="form-input" id="profile-username" value="${state.user.username}" minlength="4">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Yeni Şifrə (dəyişdirmək istəyirsinizsə)</label>
                        <input type="password" class="form-input" id="profile-password" placeholder="••••••••" minlength="6">
                    </div>
                    <button type="submit" class="btn btn-primary">Yadda Saxla</button>
                </form>
            </div>
        </section>
    `;
}

function renderSearchPage() {
    const query = state.pageData?.query || '';
    const results = state.pageData?.results || [];
    return `
        <div class="page-header">
            <h1 class="page-title">Axtarış Nəticələri</h1>
            <p class="page-subtitle">"${query}" üçün ${results.length} nəticə tapıldı</p>
        </div>
        <section class="section" style="padding-top: 0;">
            <div class="movie-grid">
                ${results.length ? results.map(movie => renderMovieCard(movie)).join('') : renderEmptyState('Nəticə tapılmadı', 'Başqa axtarış edin')}
            </div>
        </section>
    `;
}

function renderEmptyState(title, description) {
    return `
        <div class="empty-state">
            <div class="empty-icon">${icons.film}</div>
            <h3 class="empty-title">${title}</h3>
            <p class="empty-description">${description}</p>
            <button class="btn btn-primary" onclick="navigate('movies')">Filmləri Kəşf Et</button>
        </div>
    `;
}

function renderAuthRequired() {
    return `
        <div class="empty-state" style="padding-top: 150px;">
            <div class="empty-icon">${icons.user}</div>
            <h3 class="empty-title">Giriş Tələb Olunur</h3>
            <p class="empty-description">Bu səhifəni görmək üçün daxil olmalısınız</p>
            <button class="btn btn-primary" onclick="navigate('login')">Daxil Ol</button>
        </div>
    `;
}

// ═══ EVENT HANDLERS ═══
async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    await login(email, password);
}

async function handleRegister(e) {
    e.preventDefault();
    const username = document.getElementById('register-username').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    await register(username, email, password);
}

async function handleProfileUpdate(e) {
    e.preventDefault();
    const username = document.getElementById('profile-username').value;
    const password = document.getElementById('profile-password').value;
    try {
        const data = { username };
        if (password) data.passwordHash = password;
        await api.put('/profile', data);
        showToast('Profil yeniləndi!', 'success');
        await loadUserProfile();
        render();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

function toggleSearch() {
    const container = document.getElementById('search-container');
    const input = document.getElementById('search-input');
    container.classList.toggle('active');
    if (container.classList.contains('active')) input.focus();
}

async function handleSearch(e) {
    if (e.key === 'Enter') {
        const query = e.target.value.trim();
        if (query) {
            const results = await searchMovies(query);
            navigate('search', { query, results });
        }
    }
}

function attachEventListeners() {
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
}

// ═══ INITIALIZATION ═══
async function init() {
    // Intro animasyonunu 4 saniye sonra kaldır
    setTimeout(() => {
        const intro = document.getElementById('intro');
        if (intro) {
            intro.classList.add('intro-hidden');
        }
    }, 4000);
    
    document.getElementById('app').innerHTML = `<div class="loading-overlay"><div class="loading-spinner"></div></div>`;
    
    if (state.token) {
        await loadUserProfile();
        await loadWatchlist();
        await loadUserReviews();
    }
    
    await loadPopularMovies();
    
    const hash = window.location.hash.slice(1);
    if (hash) state.currentPage = hash;
    
    render();
}

document.addEventListener('DOMContentLoaded', init);
