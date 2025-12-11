const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const User = require('./User');
const Animal = require('./Animal');

const Sighting = sequelize.define('Sighting', {
  userId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Users', key: 'id' } },
  animalId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Animals', key: 'id' } },
  location: { type: DataTypes.STRING, allowNull: true },
  date: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  notes: { type: DataTypes.TEXT, allowNull: true },
  photo: { type: DataTypes.STRING, allowNull: true },
});

Sighting.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Sighting, { foreignKey: 'userId', as: 'sightings' });

Sighting.belongsTo(Animal, { foreignKey: 'animalId', as: 'animal' });
Animal.hasMany(Sighting, { foreignKey: 'animalId', as: 'sightings' });

module.exports = Sighting;
