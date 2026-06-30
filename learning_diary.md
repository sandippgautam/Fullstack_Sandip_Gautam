# Lappeenrannan teknillinen yliopisto
**School of Engineering Science**  
Software Development Skills: Full-Stack, Online course  
**Sandip Gautam**

---

# LEARNING DIARY — FULL-STACK MODULE

---

## Date: 15.6.2026

**Activity:** Course orientation, environment setup, watched NodeJS Introduction video (updated version)

**Learning outcome:**  
I started the full-stack module today by reading through the general course information carefully. I understood that the goal is to combine MongoDB, Express and Node.js with React to build a complete MERN-stack project. The project should represent my real skills as a developer, not just a tutorial copy.

I watched the Node.js Introduction video and learned about the core Node.js module system — how `require` and `module.exports` work. I explored built-in modules like `path`, `url`, `fs` and `events`. The most eye-opening part was building a basic HTTP server from scratch using just the `http` module — no frameworks, pure Node. I had not really understood before how low-level web servers work underneath Express.

I set up my local development environment: installed Node.js v20 LTS, MongoDB Community Edition as a service (so it starts automatically), VS Code with the ESLint and Prettier extensions. I also created my GitHub repository and made the first commit. Everything went smoothly.

I decided my project will be a Space Explorer dashboard called CosmicVault — using real NASA APIs to show astronomy pictures, Mars rover photos and asteroid data. I want it to look genuinely impressive, not like a typical CRUD tutorial.

---

## Date: 16.6.2026

**Activity:** Node.js deeper dive — HTTP module, events, file system. Started Express setup.

**Learning outcome:**  
I continued with Node.js today and went deeper into the `fs` module — reading and writing files both synchronously and asynchronously. I learned why async file operations matter for a server: if you block the event loop reading a file synchronously, no other requests can be processed in the meantime. The event-driven architecture of Node.js started to click.

I also watched part of the Express JS Crash Course (new video) and began setting up my backend. I installed Express, created `server.js`, and defined my first route `GET /`. I tested it in the browser and got a JSON response — it felt good to see the server actually working.

I ran into a small problem with CORS when I later tried to call the API from a separate frontend — the browser blocked the request. I googled it and found the `cors` npm package, which solved it with one line. I learned what CORS is and why browsers enforce it as a security policy.

By end of day I had a working Express server with basic routing and CORS enabled.

---

## Date: 17.6.2026

**Activity:** MongoDB Crash Course (new video), Mongoose setup, NASA API proxy routes

**Learning outcome:**  
Today I worked through the MongoDB Crash Course. I learned the difference between SQL (relational, tables, strict schema) and NoSQL (document-based, flexible schema, JSON-like documents). MongoDB stores data as BSON documents in collections — I practised `insertOne`, `find`, `updateOne`, `deleteOne` in the MongoDB shell.

Then I connected MongoDB to Express using Mongoose. I learned that Mongoose adds a schema layer on top of MongoDB, which helps catch mistakes early. I defined my first Mongoose model — the `Favourite` schema — with fields for type, nasaId, title, imageUrl, description and timestamps.

The most exciting part today was setting up the NASA API proxy routes. I registered for a free NASA API key at api.nasa.gov, then built Express routes that call the NASA endpoints using `axios` and forward the data to the frontend. The reason I proxy through the backend instead of calling NASA directly from React is to hide the API key — if it's in frontend code, anyone can steal it by viewing source.

By end of day: `/api/nasa/apod`, `/api/nasa/mars` and `/api/nasa/asteroids` were all working and returning real space data.

---

## Date: 18.6.2026

**Activity:** CRUD routes for Favourites — complete REST API

**Learning outcome:**  
Today I built the full CRUD API for the Favourites feature. I learned what REST means in practice — representational state transfer, using HTTP verbs (GET, POST, PUT, DELETE) to represent operations on resources.

I implemented:
- `GET /api/favourites` — fetch all saved items, sorted by newest first
- `POST /api/favourites` — save a new item to MongoDB
- `DELETE /api/favourites/:id` — remove by MongoDB `_id`

I also added a unique compound index on `nasaId + type` to prevent duplicate saves. I learned about MongoDB error code 11000 (duplicate key) and handled it gracefully in the route.

Testing the API with Thunder Client (VS Code extension, similar to Postman) was very useful — I could send requests and inspect responses without a frontend yet. I committed the complete backend to the repository.

---

## Date: 20.6.2026

**Activity:** React Crash Course — components, state, hooks, JSX

**Learning outcome:**  
After a rest day on the 19th I jumped into React. I watched the React Crash Course video and learned the fundamentals:
- JSX — HTML-like syntax that compiles to JavaScript
- Components — reusable building blocks, functions that return JSX
- Props — passing data down into components
- State with `useState` — how React re-renders when state changes
- `useEffect` — running side effects (like API calls) after render

I scaffolded the frontend using Vite (`npm create vite@latest`) instead of Create React App, because Vite is much faster. I set up React Router for client-side navigation and created placeholder pages for Home, Mars, Asteroids, Favourites and About.

The concept of the virtual DOM was new to me — React keeps a lightweight copy of the DOM and only updates what actually changed, which is why it's fast.

---

## Date: 22.6.2026

**Activity:** Built Home page, APOD integration, custom `useApi` hook

**Learning outcome:**  
Today I built the Home page properly — the main landing page with a hero section and the Astronomy Picture of the Day.

I created a custom hook `useApi` that abstracts the fetch pattern: it takes a URL, manages `loading`, `data` and `error` state internally, and triggers re-fetching when dependencies change. This taught me the real power of hooks — you can extract and reuse stateful logic between components without repeating yourself.

The APOD card shows the real NASA image (or an iframe for video APODs), the date, title and full description. I added a "Save to Favourites" button that POSTs to the backend and updates the button state to "Saved!" — no page reload needed thanks to React's state model.

I also built the `StarBackground` component — an animated HTML5 canvas that renders twinkling stars falling slowly, giving the night-mode its signature look.

---

## Date: 24.6.2026

**Activity:** Mars Rover Gallery page — filters, rover selection, photo grid

**Learning outcome:**  
Mars day! I built the full Mars Rover Gallery page. Users can select a rover (Curiosity, Opportunity, Spirit) and a Martian sol number, then fetch real photos taken on that day. The data comes from NASA's Mars Rover Photos API.

I learned about controlled components in React — form elements like `<select>` whose value is controlled by React state rather than the DOM. When the user changes the dropdown, React state updates and the component re-renders to reflect the new selection.

I displayed up to 24 photos in a responsive CSS grid. Each card shows the camera name, sol number, rover name, Earth date and a Save button. I used lazy loading (`loading="lazy"`) on images to avoid downloading hundreds of photos at once.

The trickiest part was the empty state — some sol/rover combinations have no photos. I added an "empty state" component that shows a friendly message rather than a blank grid.

---

## Date: 25.6.2026

**Activity:** Asteroid Tracker page — live data, filtering, stats panel

**Learning outcome:**  
Today I built the Near-Earth Asteroids tracker — probably the most impressive page in the app. The NASA NeoWs API returns all asteroids approaching Earth in a 7-day window.

I learned about `Object.values().flat()` to convert the API's date-grouped object into a flat array. I built:
- Stats row — total count, hazardous count, safe count
- Filter buttons — All / Hazardous / Safe
- Data cards — asteroid name, diameter in metres, velocity in km/h, miss distance in km, hazard badge

The "hazardous" badge system — red warning for potentially hazardous asteroids, green for safe — was a fun UI challenge. I used conditional CSS classes to style them differently.

I also learned `Number().toLocaleString()` to format large numbers like miss distance (e.g. 7,432,000 km) with commas, making them readable.

---

## Date: 26.6.2026

**Activity:** Favourites page — MongoDB full integration, filter by type, delete

**Learning outcome:**  
Today I completed the Favourites page — the page that brings the full MERN stack together end to end. The React frontend fetches saved items from Express, which retrieves them from MongoDB.

I built filtering by type (all / APOD / Mars / Asteroid) using React state — no extra API calls, just filtering the already-fetched array. This is a frontend concern; the data is already in memory.

The delete flow was satisfying to implement: click "Remove" → `axios.delete` to backend → Mongoose `findByIdAndDelete` → React state updates by filtering out the removed item. The card disappears instantly with no page reload.

I also noticed that on the Favourites page, if there are no items, I show an "empty state" prompting the user to go explore. Good UX matters even in assignment projects.

---

## Date: 27.6.2026

**Activity:** Day/Night theme system — ThemeContext, CSS variables, animated toggle

**Learning outcome:**  
Today I implemented the day/night theme toggle — one of the features I was most excited about.

I built it using React Context API (`createContext`, `useContext`, `useEffect`) so any component in the tree can read the current theme and trigger a toggle without prop drilling. The `ThemeProvider` wraps the entire app.

The theme is applied by setting a `data-theme` attribute on the `<html>` element. All colours are defined as CSS custom properties (variables) that change based on this attribute — night mode uses deep navy/black with cyan accents, day mode uses sky blue and white with blue accents. Switching the attribute makes the entire UI transition in 0.5s thanks to CSS `transition` on `background` and `color`.

The star canvas adapts too: night mode renders 200 bright white stars, day mode renders 60 translucent blue particles that look like drifting light. The user's preference is saved in `localStorage` so it persists across visits.

---

## Date: 28.6.2026

**Activity:** Responsive design, UI polish, animations, glassmorphism

**Learning outcome:**  
Today was polish day. I went through every page on a mobile viewport and fixed layout issues — mostly converting fixed-width layouts to `grid-template-columns: repeat(auto-fill, minmax(300px, 1fr))` which automatically wraps cards on small screens.

I added glassmorphism to the cards (`backdrop-filter: blur(16px)` with a semi-transparent background) which gives the UI that modern frosted-glass look. Combined with the star background behind, it creates a real sense of depth.

I also added hover effects — cards lift with `transform: translateY(-6px)` and glow brighter at the border. The hero title has a `pulseGlow` CSS animation using `filter: drop-shadow` that makes it feel alive.

I learned that `backdrop-filter` must have a non-opaque background to be visible — if the element's background is fully solid, there's nothing to blur through it. A subtle bug I spent 20 minutes on!

---

## Date: 29.6.2026

**Activity:** Final integration testing, learning diary, video link file

**Learning outcome:**  
Today I tested the complete application end to end:
- Backend API → MongoDB connection ✓
- Frontend → Backend proxy via Vite ✓
- Save to favourites (POST) ✓
- Delete from favourites (DELETE) ✓
- Theme toggle persistence ✓
- Responsive on mobile ✓

I also wrote this learning diary and the `video_link.md` placeholder. Reflecting on the past two weeks, the biggest things I learned are:

1. How the MERN stack fits together — React talks to Express via HTTP, Express talks to MongoDB via Mongoose.
2. The importance of the API proxy pattern for hiding keys.
3. React Context for global state without Redux.
4. CSS custom properties as the cleanest way to implement themes.
5. Always test empty states, error states and loading states — not just the happy path.

I committed all files and pushed to the repository.

---

## Date: 30.6.2026

**Activity:** Final review, README completion, repository cleanup

**Learning outcome:**  
On the final day I reviewed the full repository to make sure all course requirements are met:

- ✅ My name (Sandip Gautam) — in README, About page, server response header, package.json
- ✅ Learning diary — this document, June 15–30, full reflections
- ✅ Project — complete CosmicVault MERN app with MongoDB, Express, React, Node.js
- ✅ README — step-by-step instructions to run the project locally
- ✅ Video link file — `video_link.md` with placeholder for demo recording

Looking back at the two weeks: I went from barely understanding how a Node HTTP server works to having a complete full-stack app with a database, REST API, React frontend with routing and state management, a custom theme system and live NASA data. The MERN stack makes a lot more sense now as a whole — each piece has a clear role and they connect in a logical way.

The most valuable skill I developed is debugging full-stack issues — when something breaks, you have to think about which layer the problem is in: the database, the Express route, the network request, or the React component. Working through those problems systematically is what being a developer actually feels like.

---

## Date: 30.6.2026 (afternoon)

**Activity:** Added ISS Live Tracker, Space News Feed, Space Weather dashboard, Rocket Launch calendar, and Planet Explorer pages

**Learning outcome:**
After reviewing the project I decided to push it further and add genuinely useful features beyond the original scope. I wanted the app to feel like a real product someone might actually use, not just a course exercise.

**ISS Live Tracker:** I built a canvas-based world map from scratch in React — no external map library. The ISS position updates every 5 seconds via a backend route that calls the wheretheiss.at API (with a realistic orbital simulation fallback). I learned about the `setInterval` cleanup pattern in `useEffect` to avoid memory leaks, and how to project lat/lon coordinates onto a 2D canvas using equirectangular projection. Drawing the orbit trail by storing recent positions in a `useRef` array taught me when to use `useRef` vs `useState` — refs don't trigger re-renders, which is exactly what you want for animation data.

**Space News:** I integrated the Spaceflight News API through the Express proxy. The page has a featured hero article plus a card grid, and a live search filter. I learned that filtering on the frontend (filtering an already-fetched array) is much faster than making a new API call for every keystroke — you only need server-side search when the dataset is too large to load at once.

**Space Weather:** I connected to the NOAA Space Weather Prediction Center API to show the planetary Kp index, solar wind speed, particle density and aurora visibility forecast. The hardest part was building the 24-hour Kp bar chart — a pure canvas/div visualisation without any chart library. I learned about NOAA's JSON feed format and how to parse geomagnetic storm data. The aurora guide table was a good exercise in mapping data ranges to visual indicators.

**Rocket Launches:** The Launch Library 2 API returns structured launch data with countdowns. The most exciting component was the live countdown timer — I used `setInterval` inside `useEffect` to recalculate the remaining time every second. This taught me about closure behaviour in intervals: you have to be careful that the interval function captures the right value of `net` (the launch time), otherwise it becomes stale.

**Planet Explorer:** This page uses no external API — all planet data is hardcoded with real values from NASA fact sheets. The distance scale bar uses logarithmic scaling (`Math.log`) because the solar system spans such vast distances that a linear scale would make the inner planets invisible. I learned that data visualisation often requires transforming data before displaying it, and choosing the right scale is as important as the visual design.

Overall, these features pushed my React skills significantly — custom hooks, canvas drawing, real-time intervals, and thinking about when to fetch vs when to compute on the client.
