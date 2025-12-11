const express = require('express');
const cors = require('cors');
const sequelize = require('./database');
require('dotenv').config();

const authController = require('./controllers/authController');
const categoriesController = require('./controllers/categoriesController');
const habitatsController = require('./controllers/habitatsController');
const dietsController = require('./controllers/dietsController');
const conservationController = require('./controllers/conservationController');
const animalsController = require('./controllers/animalsController');
const sightingsController = require('./controllers/sightingsController');
const commentsController = require('./controllers/commentsController');
const likesController = require('./controllers/likesController');
const favoritesController = require('./controllers/favoritesController');
const auth = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3010;

app.use(cors({ origin: '*', methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.json());

sequelize.sync().then(() => { console.log('Database synchronized'); });

app.get('/', (req, res) => {
  res.json({
    message: 'Animals API - 10 entities',
    endpoints: {
      auth: 'POST /auth/register, POST /auth/login, POST /auth/refresh, POST /auth/logout (auth)',
      categories: 'GET /categories, GET /categories/:id, POST /categories (auth), PUT /categories/:id (auth), DELETE /categories/:id (auth)',
      habitats: 'GET /habitats, GET /habitats/:id, POST /habitats (auth), PUT /habitats/:id (auth), DELETE /habitats/:id (auth)',
      diets: 'GET /diets, GET /diets/:id, POST /diets (auth), PUT /diets/:id (auth), DELETE /diets/:id (auth)',
      conservation: 'GET /conservation, GET /conservation/:id, POST /conservation (auth), PUT /conservation/:id (auth), DELETE /conservation/:id (auth)',
      animals: 'GET /animals?q=&categoryId=&habitatId=&dietId=&conservationStatusId=&limit=&offset=, GET /animals/:id, POST /animals (auth), PUT /animals/:id (auth), DELETE /animals/:id (auth)',
      sightings: 'GET /sightings, GET /sightings/:id, POST /sightings (auth), PUT /sightings/:id (auth), DELETE /sightings/:id (auth)',
      comments: 'GET /comments/:animalId, POST /comments (auth), DELETE /comments/:id (auth)',
      likes: 'POST /likes/toggle (auth), GET /likes/:animalId',
      favorites: 'GET /favorites (auth), POST /favorites/toggle (auth)'
    }
  });
});

// Auth
app.post('/auth/register', authController.register);
app.post('/auth/login', authController.login);
app.post('/auth/refresh', authController.refresh);
app.post('/auth/logout', auth, authController.logout);

// Categories
app.get('/categories', categoriesController.getAll);
app.get('/categories/:id', categoriesController.getById);
app.post('/categories', auth, categoriesController.create);
app.put('/categories/:id', auth, categoriesController.update);
app.delete('/categories/:id', auth, categoriesController.delete);

// Habitats
app.get('/habitats', habitatsController.getAll);
app.get('/habitats/:id', habitatsController.getById);
app.post('/habitats', auth, habitatsController.create);
app.put('/habitats/:id', auth, habitatsController.update);
app.delete('/habitats/:id', auth, habitatsController.delete);

// Diets
app.get('/diets', dietsController.getAll);
app.get('/diets/:id', dietsController.getById);
app.post('/diets', auth, dietsController.create);
app.put('/diets/:id', auth, dietsController.update);
app.delete('/diets/:id', auth, dietsController.delete);

// Conservation Status
app.get('/conservation', conservationController.getAll);
app.get('/conservation/:id', conservationController.getById);
app.post('/conservation', auth, conservationController.create);
app.put('/conservation/:id', auth, conservationController.update);
app.delete('/conservation/:id', auth, conservationController.delete);

// Animals
app.get('/animals', animalsController.getAll);
app.get('/animals/:id', animalsController.getById);
app.post('/animals', auth, animalsController.create);
app.put('/animals/:id', auth, animalsController.update);
app.delete('/animals/:id', auth, animalsController.delete);

// Sightings
app.get('/sightings', sightingsController.getAll);
app.get('/sightings/:id', sightingsController.getById);
app.post('/sightings', auth, sightingsController.create);
app.put('/sightings/:id', auth, sightingsController.update);
app.delete('/sightings/:id', auth, sightingsController.delete);

// Comments
app.get('/comments/:animalId', commentsController.getByAnimal);
app.post('/comments', auth, commentsController.create);
app.delete('/comments/:id', auth, commentsController.delete);

// Likes
app.post('/likes/toggle', auth, likesController.toggle);
app.get('/likes/:animalId', likesController.getByAnimal);

// Favorites
app.get('/favorites', auth, favoritesController.getMyFavorites);
app.post('/favorites/toggle', auth, favoritesController.toggle);

app.listen(PORT, () => { console.log(`🦁 Animals API is running on http://localhost:${PORT}`); });
