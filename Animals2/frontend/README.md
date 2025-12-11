# Animals Frontend

React приложение для Animals API.

## Запуск

```bash
cd /Users/andrei/Desktop/coding_lessons/lectures/broken_projects/animals/frontend
npm install
npm run dev
```

Приложение будет доступно на `http://localhost:5173`

**Важно:** Убедитесь, что backend запущен на `http://localhost:3010`

## Функционал

### Публичные страницы
- **Home (/)** - список всех животных с фильтрами и поиском
  - Поиск по имени и научному названию
  - Фильтры: категория, среда обитания, тип питания, статус охраны
  - Карточки животных с основной информацией

- **Login (/login)** - вход в систему
- **Register (/register)** - регистрация нового пользователя

### Защищённые страницы (требуют авторизации)
- **Animal Detail (/animals/:id)** - детальная информация о животном
  - Полная информация (категория, среда обитания, вес, продолжительность жизни)
  - Лайки
  - Добавление в избранное
  - Комментарии (просмотр, создание, удаление своих)
  - Создание наблюдений (sightings)

- **Sightings (/sightings)** - список всех наблюдений
  - Просмотр всех наблюдений пользователей
  - Удаление своих наблюдений

- **Favorites (/favorites)** - избранные животные
  - Список животных, добавленных в избранное

## Технологии

- React 18.2
- React Router DOM 6.20
- Vite 5.0
- Только react-router для роутинга (без других библиотек)

## Структура

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Навигация и header
│   │   └── AnimalCard.jsx      # Карточка животного
│   ├── pages/
│   │   ├── Home.jsx            # Главная с фильтрами
│   │   ├── Login.jsx           # Авторизация
│   │   ├── Register.jsx        # Регистрация
│   │   ├── AnimalDetail.jsx    # Детали животного
│   │   ├── Sightings.jsx       # Наблюдения
│   │   └── Favorites.jsx       # Избранное
│   ├── api.js                  # API сервис
│   ├── index.css               # Стили
│   ├── App.jsx                 # Роутинг
│   └── main.jsx                # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## Демо-данные

После seed backend'а доступны:
- Email: `demo@animals.local`
- Password: `password`

Или:
- Email: `researcher@animals.local`
- Password: `password`
