# 🏙️ CivicFix — AI-Powered Civic Issue Management Platform

> **Report. Validate. Resolve.** — The smartest way to report and resolve civic issues using AI-powered validation and intelligent prioritization.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Database Setup](#1-database-setup)
  - [Backend Setup](#2-backend-setup)
  - [Frontend Setup](#3-frontend-setup)
- [Default Credentials](#default-credentials)
- [API Reference](#api-reference)
- [User Roles & Workflows](#user-roles--workflows)
- [Screenshots](#screenshots)
- [License](#license)

---

## Overview

**CivicFix** is a full-stack web application designed to bridge the gap between citizens and municipal authorities. It allows anyone — including guests — to report civic issues like potholes, garbage dumps, sewage leaks, and more. The platform leverages AI-powered validation to confirm whether a reported issue is a legitimate civic concern, and uses a smart prioritization algorithm to help administrators focus on the most critical problems first.

### 🎯 Problem Statement
Cities receive thousands of civic complaints daily, many of which are duplicates, spam, or lack essential details. Manual triage is slow and inefficient.

### 💡 Solution
CivicFix automates intake and triage with:
- **AI Validation** — Automatically detects valid civic keywords (potholes, sewage, garbage, etc.) and flags invalid reports for manual review.
- **Smart Prioritization** — A weighted algorithm ranks issues by severity, report count, and AI validation status.
- **Automated Reminders** — A scheduler flags stagnant complaints and sends ETA notifications.

---

## Key Features

| Feature | Description |
|---|---|
| 🧠 **AI Validation** | Keyword-based AI validates reported issues in real-time and assigns severity levels |
| 📊 **Smart Prioritization** | Weighted scoring algorithm (`report_count × 1.5 + severity × 5.0 + AI_bonus`) ranks complaints |
| 🔐 **JWT Authentication** | Secure role-based access with JSON Web Tokens |
| 👥 **Role-Based Dashboards** | Separate dashboards for Citizens and Admins with tailored views |
| 📷 **Image Upload** | Attach photos of civic issues with file upload support |
| 📍 **Geolocation** | Capture GPS coordinates with reported issues for spatial routing |
| ⏰ **Automated Reminders** | Scheduled daily job flags stagnant issues (>2 weeks) and approaching ETAs |
| 🏷️ **Department Filtering** | Admins can filter complaints by department and location |
| 📈 **Status Tracking** | Full lifecycle tracking: `SUBMITTED → REVIEWED → IN_PROGRESS → RESOLVED` |
| 🌐 **Guest Reporting** | No account needed — guests can report issues directly |

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 18.2 | UI Component Library |
| **Vite** | 5.1 | Build Tool & Dev Server |
| **React Router DOM** | 6.22 | Client-Side Routing |
| **Axios** | 1.6 | HTTP Client |
| **Lucide React** | 0.344 | Icon Library |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| **Spring Boot** | 3.2.3 | Application Framework |
| **Spring Security** | — | Authentication & Authorization |
| **Spring Data JPA** | — | ORM & Database Access |
| **MySQL Connector** | — | Database Driver |
| **JJWT** | 0.11.5 | JWT Token Management |
| **Lombok** | 1.18.34 | Boilerplate Reduction |
| **Java** | 17 | Runtime |

### Database
| Technology | Purpose |
|---|---|
| **MySQL** | Relational Database |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React + Vite)                  │
│  ┌──────────┐ ┌──────────┐ ┌───────────┐ ┌───────────────────┐  │
│  │ Landing  │ │  Guest   │ │  Citizen  │ │      Admin        │  │
│  │  Page    │ │  Report  │ │ Dashboard │ │    Dashboard      │  │
│  └──────────┘ └──────────┘ └───────────┘ └───────────────────┘  │
│  ┌──────────┐ ┌──────────┐                                      │
│  │  Login   │ │  Signup  │        ← React Router DOM            │
│  └──────────┘ └──────────┘                                      │
│                    ↕ Axios (HTTP + JWT Bearer Token)             │
└─────────────────────────────────────────────────────────────────┘
                             │
                    REST API (Port 8080)
                             │
┌─────────────────────────────────────────────────────────────────┐
│                  BACKEND (Spring Boot 3.2.3)                    │
│                                                                 │
│  ┌──── Controllers ────────────────────────────────────────┐    │
│  │  AuthController  │ ComplaintController │ UpdateController│    │
│  │  FileUploadController                                   │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                 │
│  ┌──── Services ───────────────────────────────────────────┐    │
│  │  ComplaintService  │  MockAIService  │ ReminderService  │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                 │
│  ┌──── Security ───────────────────────────────────────────┐    │
│  │  JwtUtils │ JwtAuthFilter │ SecurityConfig │ UserDetails│    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                 │
│  ┌──── Models / Entities ──────────────────────────────────┐    │
│  │        User  │  Complaint  │  Update                    │    │
│  └─────────────────────────────────────────────────────────┘    │
│                             ↕ Spring Data JPA                   │
└─────────────────────────────────────────────────────────────────┘
                             │
                    JDBC (Port 3306)
                             │
              ┌──────────────────────────┐
              │     MySQL Database       │
              │   Database: civicfix     │
              │   Tables: users,         │
              │   complaints, updates    │
              └──────────────────────────┘
```

---

## Project Structure

```
CivicFix/
├── backend/                          # Spring Boot Backend
│   ├── pom.xml                       # Maven dependencies
│   └── src/main/java/com/civicfix/
│       ├── CivicFixApplication.java  # Application entry point
│       ├── config/
│       │   └── WebConfig.java        # CORS & static resource config
│       ├── controller/
│       │   ├── AuthController.java       # Login & Signup endpoints
│       │   ├── ComplaintController.java   # CRUD for complaints
│       │   ├── FileUploadController.java  # Image upload handler
│       │   └── UpdateController.java      # Complaint update/comments
│       ├── model/
│       │   ├── Complaint.java        # Complaint entity (status, severity, AI fields)
│       │   ├── Update.java           # Update/comment entity
│       │   └── User.java            # User entity (roles: CITIZEN, ADMIN)
│       ├── repository/
│       │   ├── ComplaintRepository.java
│       │   ├── UpdateRepository.java
│       │   └── UserRepository.java
│       ├── security/
│       │   ├── JwtAuthenticationFilter.java  # JWT filter for requests
│       │   ├── JwtUtils.java                 # Token generation & validation
│       │   ├── SecurityConfig.java           # Security rules & endpoint access
│       │   └── UserDetailsServiceImpl.java   # Custom user details loader
│       └── service/
│           ├── ComplaintService.java    # Business logic + AI validation + priority algorithm
│           ├── MockAIService.java       # Simulated AI image validation
│           └── ReminderService.java     # Scheduled stagnant issue checker
│
├── frontend/                         # React + Vite Frontend
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── App.jsx                   # Root component with routing
│       ├── main.jsx                  # React entry point
│       ├── index.css                 # Global styles
│       ├── components/
│       │   └── Shared/
│       │       └── Navbar.jsx        # Navigation bar component
│       ├── pages/
│       │   ├── LandingPage/          # Hero section + features overview
│       │   ├── Auth/
│       │   │   ├── Login.jsx         # Login form
│       │   │   └── Signup.jsx        # Registration form (role selection)
│       │   ├── GuestReport/          # Report issues without account
│       │   ├── CitizenDashboard/     # Track submitted issues
│       │   └── AdminDashboard/       # Manage & prioritize complaints
│       └── services/
│           └── api.js                # Axios instance + API helper functions
│
├── schema.sql                        # MySQL database schema + seed data
└── README.md
```

---

## Prerequisites

Ensure you have the following installed on your system:

| Requirement | Version | Download |
|---|---|---|
| **Java JDK** | 17+ | [Download](https://adoptium.net/) |
| **Maven** | 3.8+ | [Download](https://maven.apache.org/download.cgi) |
| **Node.js** | 18+ | [Download](https://nodejs.org/) |
| **npm** | 9+ | Included with Node.js |
| **MySQL** | 8.0+ | [Download](https://dev.mysql.com/downloads/) |

---

## Getting Started

### 1. Database Setup

1. Start your MySQL server.
2. Run the schema script to create the database and seed data:

```bash
mysql -u root -p < schema.sql
```

This will:
- Create the `civicfix` database
- Create `users`, `complaints`, and `updates` tables
- Insert a default admin user

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Update database credentials in `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/civicfix?allowPublicKeyRetrieval=true&useSSL=false
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

3. Build and run the Spring Boot application:
```bash
# Build the project
mvn clean install -DskipTests

# Run the application
mvn spring-boot:run
```

The backend server will start on **http://localhost:8080**.

### 3. Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start on **http://localhost:5173** (default Vite port).

---

## Default Credentials

The schema seeds a default admin account:

| Field | Value |
|---|---|
| **Email** | `admin@civicfix.gov` |
| **Password** | `admin123` |
| **Role** | `ADMIN` |
| **Department** | `Public Works` |
| **Location** | `Central` |

> ⚠️ **Change the default credentials** before deploying to production.

---

## API Reference

All API endpoints are prefixed with `/api`. The backend runs on port `8080`.

### Authentication

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/auth/signup` | Register a new user | ❌ |
| `POST` | `/api/auth/login` | Login and receive JWT token | ❌ |

**Login Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Login Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1...",
  "role": "CITIZEN",
  "email": "user@example.com",
  "name": "John Doe",
  "department": null,
  "location": "Downtown"
}
```

### Complaints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/complaints/report` | Submit a new complaint | ❌ |
| `GET` | `/api/complaints/all` | Get all complaints (with optional filters) | ✅ |
| `GET` | `/api/complaints/my?email=` | Get complaints by reporter email | ✅ |
| `PUT` | `/api/complaints/{id}/status` | Update complaint status & ETA | ✅ |

**Query Parameters for `/api/complaints/all`:**
| Parameter | Type | Description |
|---|---|---|
| `sorted` | `boolean` | Sort by priority score |
| `department` | `string` | Filter by department |
| `location` | `string` | Filter by location |

### File Upload

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/files/upload` | Upload an image file | ❌ |

### Updates / Comments

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/updates/{complaintId}` | Add an update to a complaint | ✅ |
| `GET` | `/api/updates/{complaintId}` | Get all updates for a complaint | ✅ |

---

## User Roles & Workflows

### 🌐 Guest
- Can report civic issues without creating an account
- Can upload images and provide location data
- Receives real-time AI validation feedback on submission

### 👤 Citizen
- Can register and log in
- Can report issues tied to their account
- **Citizen Dashboard** with tabbed views:
  - **Raised** — Submitted issues awaiting review
  - **Reviewed** — Issues being reviewed or in progress
  - **Resolved** — Completed issues
- Can view authority feedback, ETA dates, and AI verification status

### 🛡️ Admin
- Full access to all complaints across the platform
- **Admin Dashboard** with:
  - **Department & Location Filtering** — View only relevant complaints
  - **Priority Sorting** — AI-powered ranking by severity, report count, and validation
  - **Status Management** — Update complaint status through the full lifecycle
  - **ETA Assignment** — Set expected resolution dates
- Receives automated reminders for stagnant issues

### Complaint Lifecycle

```
  ┌──────────┐     ┌──────────┐     ┌─────────────┐     ┌──────────┐
  │SUBMITTED │ ──→ │ REVIEWED │ ──→ │ IN_PROGRESS │ ──→ │ RESOLVED │
  └──────────┘     └──────────┘     └─────────────┘     └──────────┘
       ↑                                                       │
       │              AI Validation                            │
       │         Severity Assessment                          │
       └─── Guest / Citizen Reports ──────────────────────────┘
```

---

## AI Validation & Prioritization

### Validation Logic
When a complaint is submitted, the AI service scans the title and description for civic keywords:
- **Valid keywords**: `pothole`, `garbage`, `sewage`, `water`
- **High severity** auto-assigned for: `sewage`, `water leakage`
- If no keywords match, the complaint is flagged for manual review

### Priority Score Algorithm
```
Priority Score = (report_count × 1.5) + (severity_score × 5.0) + (ai_validated ? 10.0 : 0.0)
```

| Severity | Score |
|---|---|
| HIGH | 3 |
| MEDIUM | 2 |
| LOW | 1 |

Complaints are sorted in **descending order** of priority score, ensuring the most critical issues surface first.

---

## Environment Variables

Key configuration values are stored in `backend/src/main/resources/application.properties`:

| Property | Description | Default |
|---|---|---|
| `spring.datasource.url` | MySQL connection URL | `jdbc:mysql://localhost:3306/civicfix` |
| `spring.datasource.username` | Database username | `root` |
| `spring.datasource.password` | Database password | *(set your own)* |
| `jwt.secret` | Secret key for signing JWT tokens | *(pre-configured)* |
| `jwt.expiration` | Token expiry in milliseconds | `86400000` (24 hours) |
| `server.port` | Backend server port | `8080` |

---

## License

This project is developed for educational and demonstration purposes.

---

<p align="center">
  Built with ❤️ using <strong>React</strong>, <strong>Spring Boot</strong>, and <strong>MySQL</strong>
</p>
