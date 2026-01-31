const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const BorrowLog = sequelize.define('BorrowLog', {
  userId: DataTypes.INTEGER,
  bookId: DataTypes.INTEGER,
  latitude: DataTypes.FLOAT,
  longitude: DataTypes.FLOAT,
  borrowDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

module.exports = BorrowLog;