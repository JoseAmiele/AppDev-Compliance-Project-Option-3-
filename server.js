// server.js – Entry point
require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const path    = require('path');

const contactRoutes = require('./routes/contacts');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ───────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// ── API Routes ───────────────────────────────────────────────
app.use('/api/contacts', contactRoutes);

// ── Serve index.html for root ────────────────────────────────
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── 404 Handler ──────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

// ── Start Server ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  Contact Directory running at http://localhost:${PORT}`);
  console.log(`📡  API base: http://localhost:${PORT}/api/contacts`);
});
