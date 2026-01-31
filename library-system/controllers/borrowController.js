const { BorrowLog, Book } = require('../models');

exports.borrowBook = async (req, res) => {
  const { bookId, latitude, longitude } = req.body;
  const userId = req.headers['x-user-id'];

  const book = await Book.findByPk(bookId);
  if (!book || book.stock <= 0) {
    return res.status(400).json({ message: 'Buku tidak tersedia' });
  }

  book.stock -= 1;
  await book.save();

  const log = await BorrowLog.create({
    userId,
    bookId,
    latitude,
    longitude
  });

  res.json({ message: 'Buku berhasil dipinjam', log });
};

exports.getBorrowHistory = async (req, res) => {
  const userId = req.headers['x-user-id'];

  const history = await BorrowLog.findAll({
    where: { userId }
  });

  res.json(history);
};