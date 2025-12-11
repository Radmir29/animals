const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const ConservationStatus = sequelize.define('ConservationStatus', {
  code: { type: DataTypes.STRING, allowNull: false, unique: true }, // LC, NT, VU, EN, CR, EW, EX
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
});

module.exports = ConservationStatus;
