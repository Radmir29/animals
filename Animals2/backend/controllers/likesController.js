const Like = require('../models/Like');

exports.toggle = async (req, res) => {
  try {
    const { animalId } = req.body;
    if (!animalId) return res.status(400).json({ error: 'animalId required' });
    const existing = await Like.findOne({ where: { userId: req.user.id, animalId } });
    if (existing) {
      await existing.destroy();
      return res.json({ message: 'Like removed', liked: false });
    }
    await Like.create({ userId: req.user.id, animalId });
    res.status(201).json({ message: 'Liked', liked: true });
  } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.getByAnimal = async (req, res) => {
  try {
    const count = await Like.count({ where: { animalId: req.params.animalId } });
    res.json({ animalId: req.params.animalId, count });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
