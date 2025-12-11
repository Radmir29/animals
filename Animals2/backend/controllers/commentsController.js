const Comment = require('../models/Comment');
const Animal = require('../models/Animal');
const User = require('../models/User');

exports.getByAnimal = async (req, res) => {
  try { 
    const items = await Comment.findAll({ 
      where: { animalId: req.params.animalId },
      include: [{ model: User, as: 'user', attributes: ['id', 'username'] }],
      order: [['createdAt','DESC']]
    }); 
    res.json(items); 
  }
  catch (error) { res.status(500).json({ error: error.message }); }
};

exports.create = async (req, res) => {
  try { 
    const { animalId, text } = req.body; 
    if (!animalId || !text) return res.status(400).json({ error: 'animalId and text required' }); 
    const item = await Comment.create({ userId: req.user.id, animalId, text }); 
    const created = await Comment.findByPk(item.id, { 
      include: [{ model: User, as: 'user', attributes: ['id', 'username'] }]
    });
    res.status(201).json(created); 
  }
  catch (error) { res.status(400).json({ error: error.message }); }
};

exports.delete = async (req, res) => {
  try { 
    const item = await Comment.findByPk(req.params.id); 
    if (!item) return res.status(404).json({ error: 'Not found' }); 
    if (item.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    await item.destroy(); 
    res.json({ message: 'Deleted' }); 
  }
  catch (error) { res.status(500).json({ error: error.message }); }
};
