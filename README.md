# 📋 Contact Directory — Compliance Project (Option 3)

A full-stack CRUD mini-application built with **Node.js + Express + MySQL**.

---

## Tech Stack
| Layer      | Technology              |
|------------|-------------------------|
| Backend    | Node.js + Express       |
| Database   | MySQL (via `mysql2`)    |
| Frontend   | HTML + CSS + JavaScript (Fetch API) |
| Deployment | Localhost               |

---

## Features
- ✅ Add, view, edit, and delete contacts
- 🔍 Search contacts by name (live search)
- 🏷️ Category labels: Family, Friend, Work, General
- 📊 Contact count statistics per category
- 🔔 Toast notifications for all actions
- 🗑️ Confirmation modal before delete

---

## Setup Instructions

### 1. Install Node.js dependencies
```bash
npm install
```

### 2. Set up MySQL database
- Open **phpMyAdmin** (XAMPP) or any MySQL client
- Import the schema file:
```
database/schema.sql
```
This will create the `compliance_db` database with sample data.

### 3. Configure environment
Edit `.env` to match your MySQL credentials:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=          ← leave blank if XAMPP default
DB_NAME=compliance_db
PORT=3000
```

### 4. Start the server
```bash
node server.js
```
Or with auto-reload:
```bash
npx nodemon server.js
```

### 5. Open the app
Visit → **http://localhost:3000**

---

## API Endpoints

| Method | Endpoint                         | Description           |
|--------|----------------------------------|-----------------------|
| GET    | `/api/contacts`                  | Get all contacts      |
| GET    | `/api/contacts?search=name`      | Search by name        |
| GET    | `/api/contacts/:id`              | Get single contact    |
| POST   | `/api/contacts`                  | Create contact        |
| PUT    | `/api/contacts/:id`              | Update contact        |
| DELETE | `/api/contacts/:id`              | Delete contact        |

---

## Project Structure
```
contact-directory/
├── config/
│   └── db.js              ← MySQL connection pool
├── controllers/
│   └── contactController.js ← CRUD logic
├── database/
│   └── schema.sql         ← DB schema + sample data
├── public/
│   └── index.html         ← Frontend (HTML/CSS/JS)
├── routes/
│   └── contacts.js        ← Express route definitions
├── .env                   ← Environment config
├── package.json
├── server.js              ← App entry point
└── README.md
```

---

## Submission
- GitHub: Upload all source files
- YouTube: Record a demo video showing Create, Read (search), Update, Delete
- Email both links to: **madbrogada@bicol-u.edu.ph**
