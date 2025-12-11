const Category = require('../models/Category');
const Animal = require('../models/Animal');

exports.getAll = async (req, res) => {
  try { const items = await Category.findAll(); res.json(items); }
  catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getById = async (req, res) => {
  try {
    const item = await Category.findByPk(req.params.id, { include: [{ model: Animal, as: 'animals' }] });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.create = async (req, res) => {
  try { const { name, description } = req.body; if (!name) return res.status(400).json({ error: 'Name required' }); const item = await Category.create({ name, description }); res.status(201).json(item); }
  catch (error) { res.status(400).json({ error: error.message }); }
};

exports.update = async (req, res) => {
  try { const item = await Category.findByPk(req.params.id); if (!item) return res.status(404).json({ error: 'Not found' }); await item.update(req.body); res.json(item); }
  catch (error) { res.status(400).json({ error: error.message }); }
};

exports.delete = async (req, res) => {
  try { const item = await Category.findByPk(req.params.id); if (!item) return res.status(404).json({ error: 'Not found' }); await item.destroy(); res.json({ message: 'Deleted' }); }
  catch (error) { res.status(500).json({ error: error.message }); }
};
