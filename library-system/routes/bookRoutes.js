const express = require('express');
const router = express.Router();

const book = require('../controllers/bookController');
const { isAdmin } = require('../middleware/roleMiddleware');
const { validateBook } = require('../validators/bookValidator');

router.get('/', book.getAllBooks);
router.get('/:id', book.getBookById);

router.post('/', isAdmin, validateBook, book.createBook);
router.put('/:id', isAdmin, validateBook, book.updateBook);
router.delete('/:id', isAdmin, book.deleteBook);

module.exports = router;