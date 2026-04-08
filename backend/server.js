require("dotenv").config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = 3000;


// Middleware
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../frontend"), {
  index: false
}));

// Database files
const DB_PATH = path.join(__dirname, 'database');
const USERS_FILE = path.join(DB_PATH, 'users.json');
const BOOKINGS_FILE = path.join(DB_PATH, 'bookings.json');
const REVIEWS_FILE = path.join(DB_PATH, 'reviews.json');

// Ensure database directory exists
if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(DB_PATH);
}

// Initialize database files if they don't exist
const initializeDatabase = () => {
    if (!fs.existsSync(USERS_FILE)) {
        fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
    }
    if (!fs.existsSync(BOOKINGS_FILE)) {
        fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([], null, 2));
    }
    if (!fs.existsSync(REVIEWS_FILE)) {
        fs.writeFileSync(REVIEWS_FILE, JSON.stringify([], null, 2));
    }
};

initializeDatabase();

// Helper functions
const readJSON = (filePath) => {
    try {
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (error) {
        return [];
    }
};

const writeJSON = (filePath, data) => {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// Authentication middleware
const authenticateToken = (req, res, next) => {
    const adminOnly = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ error: "Admin access only" });
    }
    next();
};
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid token' });
        }
        req.user = user;
        next();
    });
};

// API Routes

// Get all hotels
app.get('/api/hotels', (req, res) => {
    const hotels = require('../frontend/data.js').hotels;
    const { location, category, minPrice, maxPrice, guests } = req.query;

    let filteredHotels = [...hotels];

    if (location) {
        filteredHotels = filteredHotels.filter(hotel =>
            hotel.location.toLowerCase().includes(location.toLowerCase())
        );
    }

    if (category) {
        switch (category) {
            case 'budget':
                filteredHotels = filteredHotels.filter(hotel => hotel.price <= 3500);
                break;
            case 'luxury':
                filteredHotels = filteredHotels.filter(hotel => hotel.price >= 7000);
                break;
            case 'couple':
                filteredHotels = filteredHotels.filter(hotel => hotel.coupleFriendly);
                break;
        }
    }

    if (minPrice) {
        filteredHotels = filteredHotels.filter(hotel => hotel.price >= parseInt(minPrice));
    }

    if (maxPrice) {
        filteredHotels = filteredHotels.filter(hotel => hotel.price <= parseInt(maxPrice));
    }

    if (guests) {
        filteredHotels = filteredHotels.filter(hotel =>
            hotel.rooms.some(room => room.capacity >= parseInt(guests))
        );
    }

    res.json(filteredHotels);
});

// Get single hotel
app.get('/api/hotels/:id', (req, res) => {
    const hotels = require('../frontend/data.js').hotels;
    const hotel = hotels.find(h => h.id == req.params.id);

    if (!hotel) {
        return res.status(404).json({ error: 'Hotel not found' });
    }

    res.json(hotel);
});


// User registration

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const users = readJSON(USERS_FILE); // ✅ ADD THIS

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
      role: "user",
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    writeJSON(USERS_FILE, users);

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role },
      process.env.JWT_SECRET
    );

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      }
    });

    }
    catch (error) {
        console.log("ERROR:", error);  // 🔥 ADD THIS
        res.status(500).json({ error: 'Server error' });
    }
});

// User login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const users = readJSON(USERS_FILE);

    const user = users.find(u => u.email === email);

    // ✅ check user first
    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }

    // ✅ then compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.log("LOGIN ERROR:", error); // 🔥 IMPORTANT
    res.status(500).json({ error: "Server error" });
  }
});

// Get user profile
app.get('/api/auth/profile', authenticateToken, (req, res) => {
    const users = readJSON(USERS_FILE);
    const user = users.find(u => u.id === req.user.id);

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
    });
});

// Create booking
app.post("/api/bookings", (req, res) => {
  try {
    const { hotelId, roomType, checkin, checkout, guests, totalPrice } = req.body;

    if (!hotelId || !roomType || !checkin || !checkout || !guests || !totalPrice) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const bookings = JSON.parse(fs.readFileSync("./database/bookings.json"));

    const newBooking = {
      id: Date.now().toString(),
      hotelId,
      hotelName: "Hotel",
      roomType,
      checkin,
      checkout,
      guests,
      totalPrice,
      status: "Confirmed"
    };

    bookings.push(newBooking);

    fs.writeFileSync("./database/bookings.json", JSON.stringify(bookings, null, 2));

    res.json(newBooking);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Get user bookings
app.get("/api/bookings", (req, res) => {
  const bookings = JSON.parse(fs.readFileSync("./database/bookings.json"));
  res.json(bookings);
});

// Cancel booking
app.delete('/api/bookings/:id', authenticateToken, (req, res) => {
    const bookings = readJSON(BOOKINGS_FILE);
    const bookingIndex = bookings.findIndex(b => b.id === req.params.id && b.userId === req.user.id);

    if (bookingIndex === -1) {
        return res.status(404).json({ error: 'Booking not found' });
    }

    bookings.splice(bookingIndex, 1);
    writeJSON(BOOKINGS_FILE, bookings);

    res.json({ message: 'Booking cancelled successfully' });
});

// Add review
app.post('/api/reviews', authenticateToken, (req, res) => {
    try {
        const { hotelId, rating, text } = req.body;

        if (!hotelId || !rating || !text) {
            return res.status(400).json({ error: 'All review fields are required' });
        }

        const reviews = readJSON(REVIEWS_FILE);
        const newReview = {
            id: Date.now().toString(),
            userId: req.user.id,
            hotelId: parseInt(hotelId),
            rating: parseInt(rating),
            text,
            createdAt: new Date().toISOString()
        };

        reviews.push(newReview);
        writeJSON(REVIEWS_FILE, reviews);

        res.status(201).json({
            message: 'Review added successfully',
            review: newReview
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get hotel reviews
app.get('/api/reviews/:hotelId', (req, res) => {
    const reviews = readJSON(REVIEWS_FILE);
    const hotelReviews = reviews.filter(review => review.hotelId == req.params.hotelId);
    res.json(hotelReviews);
});

// Get user wishlist (for now using localStorage simulation, but could be database)
app.get('/api/wishlist', authenticateToken, (req, res) => {
    // In a real app, this would be stored in database
    res.json([]);
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});
// ================= FRONTEND ROUTES =================

// Serve static files
app.use(express.static(path.join(__dirname, "../frontend")));

// Root route (VERY IMPORTANT)
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "index.html"));
});

// Handle all frontend routes (IMPORTANT)
app.get("/:page", (req, res) => {
    const filePath = path.join(__dirname, "../frontend", req.params.page + ".html");

    if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        res.status(404).send("Page not found");
    }
});
// Start server
app.listen(PORT, () => {
    console.log(`🚀 StayEase Backend Server running at http://localhost:${PORT}`);
    console.log(`📊 API available at http://localhost:${PORT}/api`);
    console.log(`💾 Database files stored in: ${DB_PATH}`);
});
console.log("Frontend path:", path.join(__dirname, "../frontend"));