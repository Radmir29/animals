const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const User = require('./User');
const Animal = require('./Animal');

const Comment = sequelize.define('Comment', {
  userId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Users', key: 'id' } },
  animalId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Animals', key: 'id' } },
  text: { type: DataTypes.TEXT, allowNull: false },
});

Comment.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Comment, { foreignKey: 'userId', as: 'comments' });

Comment.belongsTo(Animal, { foreignKey: 'animalId', as: 'animal' });
Animal.hasMany(Comment, { foreignKey: 'animalId', as: 'comments' });

module.exports = Comment;
