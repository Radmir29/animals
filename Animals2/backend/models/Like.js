const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const User = require('./User');
const Animal = require('./Animal');

const Like = sequelize.define('Like', {
  userId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Users', key: 'id' } },
  animalId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Animals', key: 'id' } },
}, {
  indexes: [{ unique: true, fields: ['userId', 'animalId'] }],
});

Like.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Like, { foreignKey: 'userId', as: 'likes' });

Like.belongsTo(Animal, { foreignKey: 'animalId', as: 'animal' });
Animal.hasMany(Like, { foreignKey: 'animalId', as: 'likes' });

module.exports = Like;
