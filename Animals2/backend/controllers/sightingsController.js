const Sighting = require('../models/Sighting');
const Animal = require('../models/Animal');
const User = require('../models/User');

exports.getAll = async (req, res) => {
  try { 
    const items = await Sighting.findAll({ 
      include: [
        { model: Animal, as: 'animal' },
        { model: User, as: 'user', attributes: ['id', 'username', 'email'] }
      ],
      order: [['date','DESC']]
    }); 
    res.json(items); 
  }
  catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getById = async (req, res) => {
  try { 
    const item = await Sighting.findByPk(req.params.id, { 
      include: [
        { model: Animal, as: 'animal' },
        { model: User, as: 'user', attributes: ['id', 'username', 'email'] }
      ]
    }); 
    if (!item) return res.status(404).json({ error: 'Not found' }); 
    res.json(item); 
  }
  catch (error) { res.status(500).json({ error: error.message }); }
};

exports.create = async (req, res) => {
  try { 
    const { animalId, location, date, notes, photo } = req.body; 
    if (!animalId) return res.status(400).json({ error: 'animalId required' }); 
    const item = await Sighting.create({ userId: req.user.id, animalId, location, date, notes, photo }); 
    const created = await Sighting.findByPk(item.id, { 
      include: [
        { model: Animal, as: 'animal' },
        { model: User, as: 'user', attributes: ['id', 'username', 'email'] }
      ]
    });
    res.status(201).json(created); 
  }
  catch (error) { res.status(400).json({ error: error.message }); }
};

exports.update = async (req, res) => {
  try { 
    const item = await Sighting.findByPk(req.params.id); 
    if (!item) return res.status(404).json({ error: 'Not found' }); 
    if (item.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    await item.update(req.body); 
    const updated = await Sighting.findByPk(item.id, { 
      include: [
        { model: Animal, as: 'animal' },
        { model: User, as: 'user', attributes: ['id', 'username', 'email'] }
      ]
    });
    res.json(updated); 
  }
  catch (error) { res.status(400).json({ error: error.message }); }
};

exports.delete = async (req, res) => {
  try { 
    const item = await Sighting.findByPk(req.params.id); 
    if (!item) return res.status(404).json({ error: 'Not found' }); 
    if (item.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    await item.destroy(); 
    res.json({ message: 'Deleted' }); 
  }
  catch (error) { res.status(500).json({ error: error.message }); }
};
