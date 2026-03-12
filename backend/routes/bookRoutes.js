import express from 'express';
import Book from '../models/Book.js';
import auth from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { title, price } = req.body;
    if (!title || price == null) return res.status(400).json({ message: 'Missing fields' });
    const book = await Book.create({ title, price, user: req.user._id });
    return res.json(book);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const books = await Book.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.json(books);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const { title, price } = req.body;
    const book = await Book.findOne({ _id: req.params.id, user: req.user._id });
    if (!book) return res.status(404).json({ message: 'Not found' });
    if (title) book.title = title;
    if (price != null) book.price = price;
    await book.save();
    return res.json(book);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const book = await Book.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!book) return res.status(404).json({ message: 'Not found' });
    return res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

export default router;
