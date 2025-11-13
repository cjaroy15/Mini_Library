const express = require('express');
const router = express.Router();

const Book = require('../models/Book');
const { verifyToken } = require('../middleware/auth');
const { allowRoles } = require('../middleware/role');

router.post('/', verifyToken, allowRoles(['admin']), async (req, res) => {
  try {
    const { title, author, description, year } = req.body;
    if (!title) return res.status(400).json({ message: 'Title required' });

    const book = new Book({
      title, author, description, year,
      createdBy: req.user.id
    });
    await book.save();
    res.json({ message: 'Book added', book });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const books = await Book.find().populate('createdBy', 'name email role');
    res.json({ books });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
