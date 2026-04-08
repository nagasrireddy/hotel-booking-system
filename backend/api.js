// API Service for StayEase Frontend
class ApiService {
    constructor() {
        this.baseURL = 'http://localhost:3000/api';
        this.token = localStorage.getItem('authToken');
    }

    // Helper method to get headers
    getHeaders() {
        const headers = {
            'Content-Type': 'application/json'
        };
        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        return headers;
    }

    // Generic API request method
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: this.getHeaders(),
            ...options
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'API request failed');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // Authentication methods
    async login(email, password) {
        const data = await this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });

        this.token = data.token;
        localStorage.setItem('authToken', this.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        return data;
    }

    async register(name, email, password) {
        const data = await this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ name, email, password })
        });

        this.token = data.token;
        localStorage.setItem('authToken', this.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        return data;
    }

    async getProfile() {
        return await this.request('/auth/profile');
    }

    logout() {
        this.token = null;
        localStorage.removeItem('authToken');
        localStorage.removeItem('currentUser');
    }

    // Hotel methods
    async getHotels(filters = {}) {
        const queryParams = new URLSearchParams(filters).toString();
        const endpoint = queryParams ? `/hotels?${queryParams}` : '/hotels';
        return await this.request(endpoint);
    }

    async getHotel(id) {
        return await this.request(`/hotels/${id}`);
    }

    // Booking methods
    async createBooking(bookingData) {
        return await this.request('/bookings', {
            method: 'POST',
            body: JSON.stringify(bookingData)
        });
    }

    async getBookings() {
        return await this.request('/bookings');
    }

    async cancelBooking(bookingId) {
        return await this.request(`/bookings/${bookingId}`, {
            method: 'DELETE'
        });
    }

    // Review methods
    async addReview(reviewData) {
        return await this.request('/reviews', {
            method: 'POST',
            body: JSON.stringify(reviewData)
        });
    }

    async getHotelReviews(hotelId) {
        return await this.request(`/reviews/${hotelId}`);
    }

    // Wishlist methods (for now using localStorage, but API ready)
    getWishlist() {
        return JSON.parse(localStorage.getItem('wishlist')) || [];
    }

    updateWishlist(wishlist) {
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }

    // Utility methods
    isAuthenticated() {
        return !!this.token;
    }

    getCurrentUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }
}

// Create global API instance
const api = new ApiService();

// Export for use in other files
window.ApiService = ApiService;
window.api = api;