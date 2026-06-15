# 🚀 CosmicVault — Space Explorer Dashboard

**Author:** Sandip Gautam  
**Course:** Software Development Skills: Full-Stack 2025–26, LUT University  
**Stack:** MongoDB · Express.js · React · Node.js (MERN)

---

## 🌌 What is CosmicVault?

CosmicVault is a full-stack MERN application that brings the universe to your browser using **real NASA APIs**. Explore the Astronomy Picture of the Day, browse photos taken by Mars rovers, track near-Earth asteroids, and save your favourite discoveries to a MongoDB database — all wrapped in a stunning space-themed UI with **day/night theme toggle**.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌌 APOD | NASA Astronomy Picture of the Day — image or video + description |
| 🔴 Mars Gallery | Real photos from Curiosity, Opportunity, Spirit rovers |
| ☄️ Asteroid Tracker | Live near-Earth objects — size, velocity, hazard level |
| ⭐ Favourites | Save discoveries to MongoDB, delete anytime |
| 🌗 Day/Night Theme | Toggle between dark space mode and bright solar mode |
| 📱 Responsive | Works on all screen sizes |

---

## 🛠 How to Run Locally

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally on port 27017)
- A free NASA API key from [https://api.nasa.gov](https://api.nasa.gov) *(or use `DEMO_KEY` for limited requests)*

---

### 1. Clone the Repository

```bash
git clone https://github.com/sandippgautam/Fullstack_Sandip_Gautam.git
cd Fullstack_Sandip_Gautam
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cosmicvault
NASA_API_KEY=YOUR_NASA_API_KEY_HERE
```

Start the backend server:

```bash
npm run dev
# or
npm start
```

The API will be running at **http://localhost:5000**

---

### 3. Set Up the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The app will open at **http://localhost:5173**

---

### 4. Make Sure MongoDB is Running

```bash
# macOS / Linux
mongod

# Windows (if installed as service, it auto-starts)
# Or run: net start MongoDB
```

---

## 📁 Project Structure

```
Fullstack_Sandip_Gautam/
├── backend/
│   ├── models/
│   │   └── Favourite.js       # Mongoose model
│   ├── routes/
│   │   ├── nasa.js            # NASA API proxy routes
│   │   └── favourites.js      # CRUD for saved items
│   ├── server.js              # Express entry point
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/        # Navbar, StarBackground
│   │   ├── context/           # ThemeContext (day/night)
│   │   ├── hooks/             # useApi custom hook
│   │   ├── pages/             # Home, Mars, Asteroids, Favourites, About
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── learning_diary.md
├── video_link.md
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/nasa/apod?count=1` | Astronomy Picture of the Day |
| GET | `/api/nasa/mars?rover=curiosity&sol=1000` | Mars rover photos |
| GET | `/api/nasa/asteroids` | Near-Earth asteroids (7-day window) |
| GET | `/api/favourites` | Get all saved favourites |
| POST | `/api/favourites` | Save a new favourite |
| DELETE | `/api/favourites/:id` | Delete a favourite |

---

## 🎨 Theme

Click the **☀️ Day / 🌙 Night** button in the navbar to toggle between:
- **Night mode** — deep space dark theme with animated star field
- **Day mode** — bright sky blue theme with floating light particles

Theme preference is saved in `localStorage`.

---

## 📸 Screenshots

See `video_link.md` for a full walkthrough video.
