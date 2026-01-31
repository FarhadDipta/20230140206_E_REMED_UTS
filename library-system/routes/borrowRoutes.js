const express = require('express');
const router = express.Router();

const borrow = require('../controllers/borrowController');
const { isUser } = require('../middleware/roleMiddleware');

// User meminjam buku
router.post('/', isUser, borrow.borrowBook);

// User melihat riwayat peminjaman
router.get('/history', isUser, borrow.getBorrowHistory);

module.exports = router;