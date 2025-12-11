const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const Category = require('./Category');
const Habitat = require('./Habitat');
const Diet = require('./Diet');
const ConservationStatus = require('./ConservationStatus');

const Animal = sequelize.define('Animal', {
  name: { type: DataTypes.STRING, allowNull: false },
  scientificName: { type: DataTypes.STRING, allowNull: true },
  description: { type: DataTypes.TEXT, allowNull: true },
  image: { type: DataTypes.STRING, allowNull: true },
  lifespan: { type: DataTypes.INTEGER, allowNull: true }, // in years
  weight: { type: DataTypes.DECIMAL(10,2), allowNull: true }, // in kg
  categoryId: { type: DataTypes.INTEGER, allowNull: true, references: { model: 'Categories', key: 'id' } },
  habitatId: { type: DataTypes.INTEGER, allowNull: true, references: { model: 'Habitats', key: 'id' } },
  dietId: { type: DataTypes.INTEGER, allowNull: true, references: { model: 'Diets', key: 'id' } },
  conservationStatusId: { type: DataTypes.INTEGER, allowNull: true, references: { model: 'ConservationStatuses', key: 'id' } },
});

Animal.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });
Category.hasMany(Animal, { foreignKey: 'categoryId', as: 'animals' });

Animal.belongsTo(Habitat, { foreignKey: 'habitatId', as: 'habitat' });
Habitat.hasMany(Animal, { foreignKey: 'habitatId', as: 'animals' });

Animal.belongsTo(Diet, { foreignKey: 'dietId', as: 'diet' });
Diet.hasMany(Animal, { foreignKey: 'dietId', as: 'animals' });

Animal.belongsTo(ConservationStatus, { foreignKey: 'conservationStatusId', as: 'conservationStatus' });
ConservationStatus.hasMany(Animal, { foreignKey: 'conservationStatusId', as: 'animals' });

module.exports = Animal;
