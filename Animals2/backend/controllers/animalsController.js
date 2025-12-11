const Animal = require('../models/Animal');
const Category = require('../models/Category');
const Habitat = require('../models/Habitat');
const Diet = require('../models/Diet');
const ConservationStatus = require('../models/ConservationStatus');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const { q, categoryId, habitatId, dietId, conservationStatusId, limit = 20, offset = 0 } = req.query;
    const where = {};
    if (q) where[Op.or] = [ { name: { [Op.like]: `%${q}%` } }, { scientificName: { [Op.like]: `%${q}%` } } ];
    if (categoryId) where.categoryId = categoryId;
    if (habitatId) where.habitatId = habitatId;
    if (dietId) where.dietId = dietId;
    if (conservationStatusId) where.conservationStatusId = conservationStatusId;
    const items = await Animal.findAll({ 
      where, 
      include: [
        { model: Category, as: 'category' },
        { model: Habitat, as: 'habitat' },
        { model: Diet, as: 'diet' },
        { model: ConservationStatus, as: 'conservationStatus' }
      ],
      limit: Number(limit), 
      offset: Number(offset), 
      order: [['id','DESC']]
    });
    res.json(items);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getById = async (req, res) => {
  try { 
    const item = await Animal.findByPk(req.params.id, { 
      include: [
        { model: Category, as: 'category' },
        { model: Habitat, as: 'habitat' },
        { model: Diet, as: 'diet' },
        { model: ConservationStatus, as: 'conservationStatus' }
      ]
    }); 
    if (!item) return res.status(404).json({ error: 'Not found' }); 
    res.json(item); 
  }
  catch (error) { res.status(500).json({ error: error.message }); }
};

exports.create = async (req, res) => {
  try { 
    const { name, scientificName, description, image, lifespan, weight, categoryId, habitatId, dietId, conservationStatusId } = req.body; 
    if (!name) return res.status(400).json({ error: 'Name required' }); 
    const item = await Animal.create({ name, scientificName, description, image, lifespan, weight, categoryId, habitatId, dietId, conservationStatusId }); 
    const created = await Animal.findByPk(item.id, { 
      include: [
        { model: Category, as: 'category' },
        { model: Habitat, as: 'habitat' },
        { model: Diet, as: 'diet' },
        { model: ConservationStatus, as: 'conservationStatus' }
      ]
    });
    res.status(201).json(created); 
  }
  catch (error) { res.status(400).json({ error: error.message }); }
};

exports.update = async (req, res) => {
  try { 
    const item = await Animal.findByPk(req.params.id); 
    if (!item) return res.status(404).json({ error: 'Not found' }); 
    await item.update(req.body); 
    const updated = await Animal.findByPk(item.id, { 
      include: [
        { model: Category, as: 'category' },
        { model: Habitat, as: 'habitat' },
        { model: Diet, as: 'diet' },
        { model: ConservationStatus, as: 'conservationStatus' }
      ]
    });
    res.json(updated); 
  }
  catch (error) { res.status(400).json({ error: error.message }); }
};

exports.delete = async (req, res) => {
  try { const item = await Animal.findByPk(req.params.id); if (!item) return res.status(404).json({ error: 'Not found' }); await item.destroy(); res.json({ message: 'Deleted' }); }
  catch (error) { res.status(500).json({ error: error.message }); }
};
