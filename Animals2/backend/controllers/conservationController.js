const ConservationStatus = require('../models/ConservationStatus');

exports.getAll = async (req, res) => {
  try { const items = await ConservationStatus.findAll(); res.json(items); }
  catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getById = async (req, res) => {
  try { const item = await ConservationStatus.findByPk(req.params.id); if (!item) return res.status(404).json({ error: 'Not found' }); res.json(item); }
  catch (error) { res.status(500).json({ error: error.message }); }
};

exports.create = async (req, res) => {
  try { const { code, name, description } = req.body; if (!code || !name) return res.status(400).json({ error: 'Code and name required' }); const item = await ConservationStatus.create({ code, name, description }); res.status(201).json(item); }
  catch (error) { res.status(400).json({ error: error.message }); }
};

exports.update = async (req, res) => {
  try { const item = await ConservationStatus.findByPk(req.params.id); if (!item) return res.status(404).json({ error: 'Not found' }); await item.update(req.body); res.json(item); }
  catch (error) { res.status(400).json({ error: error.message }); }
};

exports.delete = async (req, res) => {
  try { const item = await ConservationStatus.findByPk(req.params.id); if (!item) return res.status(404).json({ error: 'Not found' }); await item.destroy(); res.json({ message: 'Deleted' }); }
  catch (error) { res.status(500).json({ error: error.message }); }
};
