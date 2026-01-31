exports.validateBook = (req, res, next) => {
  const { title, author, stock } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      message: 'Title dan Author tidak boleh kosong'
    });
  }

  if (stock !== undefined && stock < 0) {
    return res.status(400).json({
      message: 'Stock tidak boleh negatif'
    });
  }

  next();
};