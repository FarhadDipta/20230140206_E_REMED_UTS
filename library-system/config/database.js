const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'library_db',
  'root',
  'Farhaddipta01',
  {
    host: 'localhost',
    dialect: 'mysql',
    port: 3307,
    logging: false
  }
);

// test koneksi
sequelize.authenticate()
  .then(() => console.log('DB Connected Successfully'))
  .catch(err => console.error('DB Error:', err));

module.exports = sequelize;
