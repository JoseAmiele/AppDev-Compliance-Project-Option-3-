// controllers/contactController.js
const db = require('../config/db');

// ── GET all contacts (with optional search by name) ──────────
exports.getAllContacts = async (req, res) => {
  try {
    const search = req.query.search || '';
    let query  = 'SELECT * FROM contacts';
    let params = [];

    if (search) {
      query  += ' WHERE name LIKE ?';
      params  = [`%${search}%`];
    }

    query += ' ORDER BY name ASC';
    const [rows] = await db.query(query, params);
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET single contact by ID ─────────────────────────────────
exports.getContactById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM contacts WHERE id = ?', [req.params.id]);
    if (rows.length === 0)
      return res.status(404).json({ success: false, message: 'Contact not found.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST create contact ──────────────────────────────────────
exports.createContact = async (req, res) => {
  try {
    const { name, phone, email, address, category } = req.body;

    if (!name || !phone || !email)
      return res.status(400).json({ success: false, message: 'Name, phone, and email are required.' });

    const [result] = await db.query(
      'INSERT INTO contacts (name, phone, email, address, category) VALUES (?, ?, ?, ?, ?)',
      [name.trim(), phone.trim(), email.trim(), address?.trim() || null, category?.trim() || 'General']
    );

    res.status(201).json({
      success: true,
      message: 'Contact created.',
      data: { id: result.insertId, name, phone, email, address, category },
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ success: false, message: 'Phone or email already exists.' });
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PUT update contact ───────────────────────────────────────
exports.updateContact = async (req, res) => {
  try {
    const { name, phone, email, address, category } = req.body;
    const { id } = req.params;

    const [check] = await db.query('SELECT id FROM contacts WHERE id = ?', [id]);
    if (check.length === 0)
      return res.status(404).json({ success: false, message: 'Contact not found.' });

    await db.query(
      'UPDATE contacts SET name=?, phone=?, email=?, address=?, category=? WHERE id=?',
      [name.trim(), phone.trim(), email.trim(), address?.trim() || null, category?.trim() || 'General', id]
    );

    res.json({ success: true, message: 'Contact updated.' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ success: false, message: 'Phone or email already exists.' });
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── DELETE contact ───────────────────────────────────────────
exports.deleteContact = async (req, res) => {
  try {
    const [check] = await db.query('SELECT id FROM contacts WHERE id = ?', [req.params.id]);
    if (check.length === 0)
      return res.status(404).json({ success: false, message: 'Contact not found.' });

    await db.query('DELETE FROM contacts WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Contact deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
