const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Member = require('../models/Member');

// ── Multer config ──────────────────────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|gif|webp/;
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.test(ext)) cb(null, true);
  else cb(new Error('Only image files are allowed'), false);
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });

// ── POST /members  (Add a new member) ─────────────────────────────────────────
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const {
      name, roll, year, degree, email, role,
      project, hobbies, certificate, internship, aboutYourAim,
    } = req.body;

    if (!name || !roll || !year || !degree || !email || !role) {
      return res.status(400).json({ error: 'Required fields: name, roll, year, degree, email, role' });
    }

    const member = new Member({
      name, roll, year, degree, email, role,
      project, hobbies, certificate, internship, aboutYourAim,
      image: req.file ? req.file.filename : '',
    });

    const saved = await member.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /members  (Get all members) ───────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /members/:id  (Get a single member) ───────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── DELETE /members/:id  (Bonus: delete a member) ─────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json({ message: 'Member deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
