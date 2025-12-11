const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const User = require('./User');
const Animal = require('./Animal');

const Favorite = sequelize.define('Favorite', {
  userId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Users', key: 'id' } },
  animalId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Animals', key: 'id' } },
}, {
  indexes: [{ unique: true, fields: ['userId', 'animalId'] }],
});

Favorite.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Favorite, { foreignKey: 'userId', as: 'favorites' });

Favorite.belongsTo(Animal, { foreignKey: 'animalId', as: 'animal' });
Animal.hasMany(Favorite, { foreignKey: 'animalId', as: 'favorites' });

module.exports = Favorite;
