# StayEase - Hotel Booking App

A modern, responsive hotel booking application built with vanilla JavaScript, HTML, and CSS.

## Features

### 🏨 Core Functionality
- **Hotel Search & Filtering**: Search by location, dates, and guest count
- **Advanced Filters**: Budget, Luxury, Couple-Friendly categories
- **Sorting Options**: Price (Low to High, High to Low), Recommended
- **Hotel Details**: Interactive maps, room availability, guest reviews
- **Booking System**: Complete booking flow with pricing calculation
- **User Authentication**: Login/Register with password strength meter
- **Wishlist**: Save favorite hotels for later
- **My Bookings**: View and manage bookings with detailed receipts

### 🎨 Enhanced UI/UX
- **Dark/Light Theme Toggle**: Persistent theme preferences
- **Responsive Design**: Mobile-first approach
- **Smooth Animations**: Loading states, hover effects, transitions
- **Auto-complete Search**: Location suggestions as you type
- **Floating Action Button**: Quick access to popular searches
- **Toast Notifications**: User feedback for all actions
- **Loading Skeletons**: Better perceived performance

### 📊 User Dashboard
- **Statistics Overview**: Total bookings, wishlist count, reviews, spending
- **Quick Actions**: Easy navigation to key features
- **Recent Activity**: Timeline of user actions
- **Support Integration**: Contact information and help

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js with Express (for serving static files)
- **Data Storage**: LocalStorage (client-side persistence)
- **Maps**: Leaflet.js for interactive hotel maps
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Poppins)

## Installation & Setup

1. **Clone or Download** the project files

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Server**:
   ```bash
   npm start
   # or
   node server.js
   ```

4. **Open in Browser**:
   Navigate to `http://localhost:3000`

## Project Structure

```
├── index.html          # Home page with search and hotel listings
├── hotel.html          # Hotel details and booking initiation
├── booking.html        # Booking form and payment summary
├── my-bookings.html    # User's booking history
├── wishlist.html       # Saved hotels
├── login.html          # Authentication page
├── user-dashboard.html # User statistics and quick actions
├── data.js             # Hotel data and sample content
├── script.js           # Main application logic
├── styles.css          # Global styles and animations
├── server.js           # Express server for static file serving
└── package.json        # Node.js dependencies
```

## Key Features Explained

### Search & Filter System
- **Location Search**: Auto-complete with existing hotel locations
- **Date Validation**: Check-in must be before check-out, minimum today
- **Guest Capacity**: Filters hotels based on room capacity
- **Category Filters**: Budget (≤₹3500), Luxury (≥₹7000), Couple-Friendly

### Booking Flow
1. **Search** → Filter hotels by criteria
2. **View Details** → See rooms, map, reviews
3. **Select Room** → Choose room type and proceed to booking
4. **Enter Details** → Customer information and dates
5. **Review & Pay** → Price breakdown with taxes and promo codes

### User Management
- **Authentication**: Simple email/password with strength indicator
- **Session Management**: Persistent login state
- **Profile Data**: Name, email, booking history
- **Dashboard**: Comprehensive user overview

## API Endpoints

- `GET /` - Serve main application
- `GET /api/hotels` - Get all hotel data (JSON)

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Contributing

This is a demonstration project. For enhancements:
1. Add new features without removing existing code
2. Maintain responsive design principles
3. Follow the existing code style and structure
4. Test on multiple devices and browsers

## License

MIT License - Feel free to use for learning and development.