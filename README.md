# Alumni Mentorship Portal

An intuitive, production-grade Full-Stack Mentorship and Community Forum Portal designed to seamlessly bridge the gap between college students and working alumni. This platform allows students to discover mentors using advanced corporate filters, book live 1-on-1 sessions with automated scheduling validation, and engage in technical discussions through a structured forum.

---

## Key Features

### 1. Smart Alumni Discovery
* **Advanced Filtering:** Dynamically filter alumni by Company (e.g., Google, Microsoft, Amazon) and Tech/Business Domains.
* **Real-time Search:** Instantly search mentors by name with zero lag.

### 2. Robust 1-on-1 Session Booking
* **Future-Date Validation:** Calendar logic completely blocks past dates, forcing users to select only present or upcoming slots.
* **Strict Slot Availability:** Custom text-inputs are replaced with a structured time-slot dropdown to ensure data consistency.
* **Automated Redirection:** Seamlessly transitions users to their personal dashboard upon a successful booking request.

### 3. Interactive Discussion Forum
* **Dynamic Content Creation:** Allows students to initiate new discussion threads tagged under specific categories (#Internships, #Placement, #CollegeLife).
* **Binary Voting System:** Features an anti-duplicate Upvote/Downvote counter logic.
* **Nested Comment Threads:** Supports collapsible comment sections with an integrated inline reply system targeting specific user tags (@username).

### 4. Student Tracking Dashboard
* **Live Status Monitoring:** A dedicated analytics panel for students to track their scheduled sessions categorized by real-time workflow statuses (Approved / Pending).

---

## Tech Stack and Architecture

The application is engineered using a decoupled full-stack architecture ensuring speed, data persistence, and zero software-overhead configuration.

* **Frontend:** React.js, Context/State Management, CSS3 (Fully Mobile Responsive)
* **Backend Framework:** Node.js, Express.js
* **Database Engine:** NeDB-Promises (A lightweight, high-performance local file-system database mimicking MongoDB schema and query syntax).
* **Cross-Origin Security:** CORS Middleware integrated.

---

## Project Structure

```text
nsut-alumni-portal/
├── frontend/             # React User Interface
│   ├── src/
│   │   ├── components/   # Modular UI components (ForumPost, MentorCard, etc.)
│   │   ├── data/         # Core structural mock datasets
│   │   ├── App.jsx       # Global State Controller & Core Router
│   │   └── App.css       # Production UI Styling Sheet
├── backend/              # Node.js Server Environment
│   ├── database/         # Auto-generated isolated text-database (.db storage)
│   ├── server.js         # Core REST API Router & Database Seeder Engine
│   └── .env              # Environment configurations
└── .gitignore            # Top-level repository security filter
