# Booking Service — Full-Stack Booking & Reservation System

This repository is a teaching project that implements a complete booking and reservation system. It includes a TypeScript React front-end (in `client/`) and a simple Node.js/Express back-end (in `server/`). The code demonstrates core concepts for building scheduling apps: displaying available slots, creating bookings with conflict detection, and managing reservations.

**Tech stack:**

-   **Front-end:** React + TypeScript + Vite
-   **Styling:** Tailwind CSS (utility-first styling)
-   **Back-end:** Node.js + Express
-   **Data storage:** In-memory array (no external database required)

**Core API endpoints (server):**

-   `GET /api/slots` — returns available time slots for a selected resource and date
-   `POST /api/bookings` — creates a new booking after conflict checks
-   `GET /api/bookings/:date/:resource` — lists bookings for a given date and resource
-   `DELETE /api/bookings/:id` — cancels a booking by ID

**Front-end features (client):**

-   Resource Selector: choose the resource to book (e.g., table or room)
-   Date Picker: pick the desired date
-   Availability View: shows clickable available time slots
-   Booking Form: collect user details (name, email) and confirm booking
-   Reservation List: view and cancel existing bookings

Getting started (basic):

1. Install and run the front-end

```powershell
cd client
npm install
npm run dev
```

2. Install and run the server

```powershell
cd server
npm install
node app.js
```

Notes:

-   The back-end uses an in-memory array to store bookings; restarting the server clears data.
-   See `docs/overview.md` for a longer project overview and development suggestions.

Disclaimer:
This README was generated (or partially generated) by an AI assistant based on the project overview in `docs/overview.md`. Please review the contents for accuracy and update any instructions, ports, or scripts to match your local setup.
