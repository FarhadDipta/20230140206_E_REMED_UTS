const { Book } = require('../models');

exports.getAllBooks = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  const books = await Book.findAndCountAll({ limit, offset });

  res.json({
    total: books.count,
    page,
    data: books.rows
  });
};

exports.getBookById = async (req, res) => {
  const book = await Book.findByPk(req.params.id);
  if (!book) {
    return res.status(404).json({ message: 'Buku tidak ditemukan' });
  }
  res.json(book);
};

exports.createBook = async (req, res) => {
  const { title, author, stock } = req.body;
  const book = await Book.create({ title, author, stock });
  res.json(book);
};

exports.updateBook = async (req, res) => {
  await Book.update(req.body, { where: { id: req.params.id } });
  res.json({ message: 'Buku berhasil diupdate' });
};

exports.deleteBook = async (req, res) => {
  await Book.destroy({ where: { id: req.params.id } });
  res.json({ message: 'Buku berhasil dihapus' });
};