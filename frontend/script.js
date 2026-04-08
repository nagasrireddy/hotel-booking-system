document.addEventListener("DOMContentLoaded", () => {

  // 👉 HOMEPAGE
  if (document.getElementById("hotelList")) {
    displayHotels(hotels);
    updateNavbar();
  }

  // 👉 BOOKING PAGE
  if (document.getElementById("checkin")) {
  console.log("Booking page loaded");
}

});

// ================= GLOBAL =================
let currentDisplayedHotels = [...hotels];

// ================= DISPLAY =================
function displayHotels(list) {
  const container = document.getElementById("hotelList");
  if (!container) return;

  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  container.innerHTML = list.map(h => {
    const isFav = wishlist.includes(h.id);

    return `
      <div class="hotel-card">
        <button onclick="toggleWishlist(event, ${h.id})">
          ${isFav ? "❤️" : "🤍"}
        </button>
        <img src="${h.image}">
        <h3>${h.name}</h3>
        <p>${h.location}</p>
        <p>₹${h.price}</p>
        <button onclick="viewHotel(${h.id})">View</button>
      </div>
    `;
  }).join("");
}

// ================= SEARCH =================
function searchHotels() {
  const locationInput = document.getElementById("location")?.value.toLowerCase().trim() || "";
  const guestInput = parseInt(document.getElementById("guests")?.value) || 1;

  const filtered = hotels.filter(h => {
    return h.location.toLowerCase().includes(locationInput);
  });

  currentDisplayedHotels = filtered;
  displayHotels(filtered);
}

// ================= FILTER =================
function filterCategory(category, btn) {
  document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  let filtered = [];

  if (category === "all") filtered = hotels;
  if (category === "budget") filtered = hotels.filter(h => h.price <= 3500);
  if (category === "luxury") filtered = hotels.filter(h => h.price >= 7000);
  if (category === "couple") filtered = hotels.filter(h => h.coupleFriendly);

  currentDisplayedHotels = filtered;
  displayHotels(filtered);
}

// ================= VIEW =================
function viewHotel(id) {
  localStorage.setItem("selectedHotelId", id);
  window.location.href = "hotel.html";
}

// ================= NAVBAR =================
function updateNavbar() {
  const nav = document.getElementById("navActions");
  if (!nav) return;

  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (user) {
    nav.innerHTML = `
      <a href="user-dashboard.html">Dashboard</a>
      <span>Hi, ${user.name}</span>
      <button onclick="logout()">Logout</button>
    `;
  } else {
    nav.innerHTML = `<a href="login.html">Login</a>`;
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

// ================= BOOKING =================
async function confirmBooking(e) {
  e.preventDefault();

  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  const hotelId = localStorage.getItem("selectedHotelId");

  // ✅ FIXED VARIABLE NAME
  const roomTypeValue = document.getElementById("displayRoom").innerText;

  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;
  const guests = document.getElementById("guests").value;
  const totalPrice = document.getElementById("displayTotal").innerText.replace("₹","");

  try {
    const res = await fetch("http://localhost:3000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({
        hotelId,
        roomType: roomTypeValue,
        checkin,
        checkout,
        guests,
        totalPrice
      })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Booking failed");
      return;
    }

    alert("Booking successful 🎉");
    window.location.href = "user-dashboard.html";

  } catch (err) {
    console.log(err);
    alert("Server error");
  }
}
function generateGuestFields() {
  const count = document.getElementById("guests").value;
  const container = document.getElementById("guestContainer");

  if (!container) return;

  container.innerHTML = "";

  for (let i = 1; i <= count; i++) {
    container.innerHTML += `
      <div>
        <h4>Guest ${i}</h4>
        <input placeholder="Name" required>
        <input type="number" placeholder="Age" required>
      </div>
    `;
  }
}