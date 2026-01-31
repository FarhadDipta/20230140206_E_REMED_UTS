exports.isAdmin = (req, res, next) => {
  if (req.headers['x-user-role'] !== 'admin') {
    return res.status(403).json({ message: 'Akses admin ditolak' });
  }
  next();
};

exports.isUser = (req, res, next) => {
  if (req.headers['x-user-role'] !== 'user') {
    return res.status(403).json({ message: 'Akses user ditolak' });
  }
  next();
};