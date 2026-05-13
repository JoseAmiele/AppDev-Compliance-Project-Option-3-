// routes/contacts.js
const express    = require('express');
const router     = express.Router();
const ctrl       = require('../controllers/contactController');

// GET  /api/contacts?search=name   – all + optional search
// GET  /api/contacts/:id            – single
// POST /api/contacts                – create
// PUT  /api/contacts/:id            – update
// DELETE /api/contacts/:id          – delete

router.get('/',     ctrl.getAllContacts);
router.get('/:id',  ctrl.getContactById);
router.post('/',    ctrl.createContact);
router.put('/:id',  ctrl.updateContact);
router.delete('/:id', ctrl.deleteContact);

module.exports = router;
