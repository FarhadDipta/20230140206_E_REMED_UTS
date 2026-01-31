const express = require('express');
const app = express();
const { sequelize } = require('./models');

app.use(express.json());

// routes
app.use('/api/books', require('./routes/bookRoutes'));
app.use('/api/borrow', require('./routes/borrowRoutes'));

// error handler (PALING BAWAH)
app.use(require('./middleware/errorHandler'));

sequelize.sync().then(() => {
  console.log('Database tersambung');
  app.listen(3000, () => {
    console.log('Server jalan di port 3000');
  });
}).catch(err => {
  console.error('DB Error:', err);
});