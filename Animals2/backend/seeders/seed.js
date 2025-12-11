const sequelize = require('../database');
const User = require('../models/User');
const Category = require('../models/Category');
const Habitat = require('../models/Habitat');
const Diet = require('../models/Diet');
const ConservationStatus = require('../models/ConservationStatus');
const Animal = require('../models/Animal');
const Sighting = require('../models/Sighting');
const Comment = require('../models/Comment');
const Like = require('../models/Like');
const Favorite = require('../models/Favorite');

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synced');

    // Users
    const users = await Promise.all([
      User.create({ username: 'demo', email: 'demo@animals.local', password: 'password', role: 'user' }),
      User.create({ username: 'researcher', email: 'researcher@animals.local', password: 'password', role: 'researcher' }),
    ]);

    // Categories
    const categories = await Promise.all([
      Category.create({ name: 'Mammals', description: 'Warm-blooded vertebrates' }),
      Category.create({ name: 'Birds', description: 'Feathered vertebrates' }),
      Category.create({ name: 'Reptiles', description: 'Cold-blooded vertebrates' }),
      Category.create({ name: 'Fish', description: 'Aquatic vertebrates' }),
    ]);

    // Habitats
    const habitats = await Promise.all([
      Habitat.create({ name: 'Tropical Rainforest', description: 'Dense forests near equator', climate: 'tropical' }),
      Habitat.create({ name: 'Savanna', description: 'Grasslands with scattered trees', climate: 'tropical' }),
      Habitat.create({ name: 'Ocean', description: 'Marine environment', climate: 'varies' }),
      Habitat.create({ name: 'Arctic', description: 'Polar regions', climate: 'arctic' }),
    ]);

    // Diets
    const diets = await Promise.all([
      Diet.create({ name: 'Carnivore', description: 'Meat-eating animals' }),
      Diet.create({ name: 'Herbivore', description: 'Plant-eating animals' }),
      Diet.create({ name: 'Omnivore', description: 'Eats both plants and meat' }),
    ]);

    // Conservation Statuses
    const statuses = await Promise.all([
      ConservationStatus.create({ code: 'LC', name: 'Least Concern', description: 'Not threatened' }),
      ConservationStatus.create({ code: 'NT', name: 'Near Threatened', description: 'Close to qualifying for threatened' }),
      ConservationStatus.create({ code: 'VU', name: 'Vulnerable', description: 'High risk in the wild' }),
      ConservationStatus.create({ code: 'EN', name: 'Endangered', description: 'Very high risk' }),
      ConservationStatus.create({ code: 'CR', name: 'Critically Endangered', description: 'Extremely high risk' }),
    ]);

    // Animals
    const animals = await Promise.all([
      Animal.create({ name: 'African Lion', scientificName: 'Panthera leo', description: 'Large carnivorous cat', lifespan: 15, weight: 190, categoryId: categories[0].id, habitatId: habitats[1].id, dietId: diets[0].id, conservationStatusId: statuses[2].id }),
      Animal.create({ name: 'Giant Panda', scientificName: 'Ailuropoda melanoleuca', description: 'Black and white bear', lifespan: 20, weight: 100, categoryId: categories[0].id, habitatId: habitats[0].id, dietId: diets[1].id, conservationStatusId: statuses[2].id }),
      Animal.create({ name: 'Bald Eagle', scientificName: 'Haliaeetus leucocephalus', description: 'North American bird of prey', lifespan: 20, weight: 6.3, categoryId: categories[1].id, habitatId: habitats[0].id, dietId: diets[0].id, conservationStatusId: statuses[0].id }),
      Animal.create({ name: 'Green Sea Turtle', scientificName: 'Chelonia mydas', description: 'Large marine turtle', lifespan: 80, weight: 160, categoryId: categories[2].id, habitatId: habitats[2].id, dietId: diets[1].id, conservationStatusId: statuses[3].id }),
      Animal.create({ name: 'Great White Shark', scientificName: 'Carcharodon carcharias', description: 'Large predatory fish', lifespan: 70, weight: 2000, categoryId: categories[3].id, habitatId: habitats[2].id, dietId: diets[0].id, conservationStatusId: statuses[2].id }),
      Animal.create({ name: 'Polar Bear', scientificName: 'Ursus maritimus', description: 'Arctic marine mammal', lifespan: 25, weight: 450, categoryId: categories[0].id, habitatId: habitats[3].id, dietId: diets[0].id, conservationStatusId: statuses[2].id }),
    ]);

    // Sightings
    const sightings = await Promise.all([
      Sighting.create({ userId: users[0].id, animalId: animals[0].id, location: 'Serengeti National Park', date: new Date('2024-01-15'), notes: 'Spotted near waterhole' }),
      Sighting.create({ userId: users[1].id, animalId: animals[1].id, location: 'Sichuan Province', date: new Date('2024-02-20'), notes: 'Eating bamboo' }),
      Sighting.create({ userId: users[0].id, animalId: animals[5].id, location: 'Arctic Circle', date: new Date('2024-03-10'), notes: 'Hunting on ice' }),
    ]);

    // Comments
    const comments = await Promise.all([
      Comment.create({ userId: users[0].id, animalId: animals[0].id, text: 'Magnificent creature!' }),
      Comment.create({ userId: users[1].id, animalId: animals[1].id, text: 'We must protect their habitat.' }),
      Comment.create({ userId: users[0].id, animalId: animals[3].id, text: 'Beautiful and endangered.' }),
    ]);

    // Likes
    const likes = await Promise.all([
      Like.create({ userId: users[0].id, animalId: animals[0].id }),
      Like.create({ userId: users[0].id, animalId: animals[1].id }),
      Like.create({ userId: users[1].id, animalId: animals[1].id }),
      Like.create({ userId: users[1].id, animalId: animals[3].id }),
    ]);

    // Favorites
    const favorites = await Promise.all([
      Favorite.create({ userId: users[0].id, animalId: animals[1].id }),
      Favorite.create({ userId: users[0].id, animalId: animals[5].id }),
      Favorite.create({ userId: users[1].id, animalId: animals[3].id }),
    ]);

    console.log('Seeding completed successfully!');
    console.log(`Created: ${users.length} users, ${categories.length} categories, ${habitats.length} habitats, ${diets.length} diets, ${statuses.length} statuses, ${animals.length} animals, ${sightings.length} sightings, ${comments.length} comments, ${likes.length} likes, ${favorites.length} favorites`);
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();
