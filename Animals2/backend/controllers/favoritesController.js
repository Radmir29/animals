const Favorite = require('../models/Favorite');
const Animal = require('../models/Animal');

exports.getMyFavorites = async (req, res) => {
  try {
    const items = await Favorite.findAll({ 
      where: { userId: req.user.id },
      include: [{ model: Animal, as: 'animal' }]
    });
    res.json(items.map(f => f.animal));
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.toggle = async (req, res) => {
  try {
    const { animalId } = req.body;
    if (!animalId) return res.status(400).json({ error: 'animalId required' });
    const existing = await Favorite.findOne({ where: { userId: req.user.id, animalId } });
    if (existing) {
      await existing.destroy();
      return res.json({ message: 'Removed from favorites', favorite: false });
    }
    await Favorite.create({ userId: req.user.id, animalId });
    res.status(201).json({ message: 'Added to favorites', favorite: true });
  } catch (error) { res.status(400).json({ error: error.message }); }
};
