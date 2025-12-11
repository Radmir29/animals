const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Diet = sequelize.define('Diet', {
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
  description: { type: DataTypes.TEXT, allowNull: true },
});

module.exports = Diet;
