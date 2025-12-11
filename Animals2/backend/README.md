# Animals API

REST API для базы данных животных с 10 сущностями: User, Category, Animal, Habitat, Diet, ConservationStatus, Sighting, Comment, Like, Favorite.

## Запуск

```bash
cd /Users/andrei/Desktop/coding_lessons/lectures/broken_projects/animals
npm install
cp .env.example .env  # отредактируйте при необходимости
npm run seed          # создаст database.sqlite
npm start             # сервер на http://localhost:3010
```

## Сущности (Models)

1. **User** - пользователи (username, email, password, role)
2. **Category** - категории животных (name, description)
3. **Habitat** - среда обитания (name, description, climate)
4. **Diet** - тип питания (name, description)
5. **ConservationStatus** - статус охраны (code, name, description)
6. **Animal** - животные (name, scientificName, description, lifespan, weight + связи)
7. **Sighting** - наблюдения животных (user, animal, location, date, notes)
8. **Comment** - комментарии к животным (user, animal, text)
9. **Like** - лайки животных (user, animal)
10. **Favorite** - избранные животные (user, animal)

## Эндпоинты

### Auth

- `POST /auth/register` - регистрация
  ```json
  { "username": "demo", "email": "demo@animals.local", "password": "password" }
  ```
- `POST /auth/login` - логин (возвращает `accessToken` и `refreshToken`)
  ```json
  { "email": "demo@animals.local", "password": "password" }
  ```
- `POST /auth/refresh` - обновить access token
  ```json
  { "refreshToken": "<refresh_token>" }
  ```
- `POST /auth/logout` - выход (требует auth)

### Categories

- `GET /categories` - все категории
- `GET /categories/:id` - категория с животными
- `POST /categories` - создать (auth)
- `PUT /categories/:id` - обновить (auth)
- `DELETE /categories/:id` - удалить (auth)

### Habitats

- `GET /habitats` - все среды обитания
- `GET /habitats/:id` - одна среда
- `POST /habitats` - создать (auth)
- `PUT /habitats/:id` - обновить (auth)
- `DELETE /habitats/:id` - удалить (auth)

### Diets

- `GET /diets` - все типы питания
- `GET /diets/:id` - один тип
- `POST /diets` - создать (auth)
- `PUT /diets/:id` - обновить (auth)
- `DELETE /diets/:id` - удалить (auth)

### Conservation Status

- `GET /conservation` - все статусы охраны
- `GET /conservation/:id` - один статус
- `POST /conservation` - создать (auth)
- `PUT /conservation/:id` - обновить (auth)
- `DELETE /conservation/:id` - удалить (auth)

### Animals

- `GET /animals?q=&categoryId=&habitatId=&dietId=&conservationStatusId=&limit=20&offset=0` - поиск/фильтрация животных
- `GET /animals/:id` - информация о животном со всеми связями
- `POST /animals` - создать (auth)
  ```json
  {
    "name": "Tiger",
    "scientificName": "Panthera tigris",
    "description": "Large cat",
    "lifespan": 15,
    "weight": 250,
    "categoryId": 1,
    "habitatId": 1,
    "dietId": 1,
    "conservationStatusId": 3
  }
  ```
- `PUT /animals/:id` - обновить (auth)
- `DELETE /animals/:id` - удалить (auth)

### Sightings (Наблюдения)

- `GET /sightings` - все наблюдения
- `GET /sightings/:id` - одно наблюдение
- `POST /sightings` - создать (auth)
  ```json
  {
    "animalId": 1,
    "location": "Serengeti",
    "date": "2024-11-26",
    "notes": "Spotted near waterhole"
  }
  ```
- `PUT /sightings/:id` - обновить своё наблюдение (auth)
- `DELETE /sightings/:id` - удалить своё наблюдение (auth)

### Comments

- `GET /comments/:animalId` - все комментарии к животному
- `POST /comments` - создать комментарий (auth)
  ```json
  { "animalId": 1, "text": "Beautiful creature!" }
  ```
- `DELETE /comments/:id` - удалить свой комментарий (auth)

### Likes

- `POST /likes/toggle` - поставить/убрать лайк (auth)
  ```json
  { "animalId": 1 }
  ```
- `GET /likes/:animalId` - количество лайков у животного

### Favorites (Избранное)

- `GET /favorites` - мои избранные животные (auth)
- `POST /favorites/toggle` - добавить/убрать из избранного (auth)
  ```json
  { "animalId": 1 }
  ```

## Примеры запросов

```bash
# Логин
curl -X POST http://localhost:3010/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@animals.local","password":"password"}'

# Получить всех животных
curl http://localhost:3010/animals

# Поиск по названию
curl "http://localhost:3010/animals?q=lion"

# Фильтр по категории
curl "http://localhost:3010/animals?categoryId=1"

# Создать наблюдение (замените <TOKEN>)
curl -X POST http://localhost:3010/sightings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"animalId":1,"location":"Safari park","notes":"Amazing sight!"}'

# Поставить лайк
curl -X POST http://localhost:3010/likes/toggle \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"animalId":1}'

# Добавить в избранное
curl -X POST http://localhost:3010/favorites/toggle \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"animalId":2}'

# Получить избранные
curl http://localhost:3010/favorites \
  -H "Authorization: Bearer <TOKEN>"
```

## Технологии

- Express.js 4.18.2
- Sequelize 6.35.0
- SQLite3 5.1.6
- JWT для аутентификации
- bcrypt для хеширования паролей
- CORS разрешён для всех источников
