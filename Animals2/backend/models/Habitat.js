const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Habitat = sequelize.define('Habitat', {
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
  description: { type: DataTypes.TEXT, allowNull: true },
  climate: { type: DataTypes.STRING, allowNull: true }, // tropical, temperate, arctic, etc
});

module.exports = Habitat;
