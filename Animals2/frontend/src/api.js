const API_URL = 'http://localhost:3010';

export const authService = {
  async register(username, email, password) {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  },

  async login(email, password) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  },

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },

  getToken() {
    return localStorage.getItem('accessToken');
  },

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated() {
    return !!this.getToken();
  }
};

export const api = {
  async request(endpoint, options = {}) {
    const token = authService.getToken();
    const headers = { 'Content-Type': 'application/json', ...options.headers };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  // Animals
  getAnimals(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/animals${query ? '?' + query : ''}`);
  },
  getAnimal(id) { return this.request(`/animals/${id}`); },
  createAnimal(data) { return this.request('/animals', { method: 'POST', body: JSON.stringify(data) }); },
  updateAnimal(id, data) { return this.request(`/animals/${id}`, { method: 'PUT', body: JSON.stringify(data) }); },
  deleteAnimal(id) { return this.request(`/animals/${id}`, { method: 'DELETE' }); },

  // Categories
  getCategories() { return this.request('/categories'); },
  getCategory(id) { return this.request(`/categories/${id}`); },

  // Habitats
  getHabitats() { return this.request('/habitats'); },

  // Diets
  getDiets() { return this.request('/diets'); },

  // Conservation
  getConservationStatuses() { return this.request('/conservation'); },

  // Sightings
  getSightings() { return this.request('/sightings'); },
  createSighting(data) { return this.request('/sightings', { method: 'POST', body: JSON.stringify(data) }); },
  deleteSighting(id) { return this.request(`/sightings/${id}`, { method: 'DELETE' }); },

  // Comments
  getComments(animalId) { return this.request(`/comments/${animalId}`); },
  createComment(data) { return this.request('/comments', { method: 'POST', body: JSON.stringify(data) }); },
  deleteComment(id) { return this.request(`/comments/${id}`, { method: 'DELETE' }); },

  // Likes
  toggleLike(animalId) { return this.request('/likes/toggle', { method: 'POST', body: JSON.stringify({ animalId }) }); },
  getLikes(animalId) { return this.request(`/likes/${animalId}`); },

  // Favorites
  getFavorites() { return this.request('/favorites'); },
  toggleFavorite(animalId) { return this.request('/favorites/toggle', { method: 'POST', body: JSON.stringify({ animalId }) }); }
};
