import { useState, useEffect } from 'react';
import { api, authService } from '../api';
import AnimalCard from '../components/AnimalCard';

function Home() {
  const [animals, setAnimals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [habitats, setHabitats] = useState([]);
  const [diets, setDiets] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filters, setFilters] = useState({
    q: '',
    categoryId: '',
    habitatId: '',
    dietId: '',
    conservationStatusId: ''
  });
  const [newAnimal, setNewAnimal] = useState({
    name: '',
    scientificName: '',
    description: '',
    lifespan: '',
    weight: '',
    categoryId: '',
    habitatId: '',
    dietId: '',
    conservationStatusId: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadAnimals();
  }, [filters]);

  const loadData = async () => {
    try {
      const [cats, habs, diets, stats] = await Promise.all([
        api.getCategories(),
        api.getHabitats(),
        api.getDiets(),
        api.getConservationStatuses()
      ]);
      setCategories(cats);
      setHabitats(habs);
      setDiets(diets);
      setStatuses(stats);
    } catch (err) {
      setError(err.message);
    }
  };

  const loadAnimals = async () => {
    try {
      setLoading(true);
      const params = {};
      Object.keys(filters).forEach(key => {
        if (filters[key]) params[key] = filters[key];
      });
      const data = await api.getAnimals(params);
      setAnimals(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleCreateAnimal = async (e) => {
    e.preventDefault();
    try {
      const data = { ...newAnimal };
      if (data.lifespan) data.lifespan = Number(data.lifespan);
      if (data.weight) data.weight = Number(data.weight);
      if (data.categoryId) data.categoryId = Number(data.categoryId);
      if (data.habitatId) data.habitatId = Number(data.habitatId);
      if (data.dietId) data.dietId = Number(data.dietId);
      if (data.conservationStatusId) data.conservationStatusId = Number(data.conservationStatusId);
      
      await api.createAnimal(data);
      setShowCreateModal(false);
      setNewAnimal({
        name: '',
        scientificName: '',
        description: '',
        lifespan: '',
        weight: '',
        categoryId: '',
        habitatId: '',
        dietId: '',
        conservationStatusId: ''
      });
      loadAnimals();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading && !animals.length) return <div className="container loading">Loading animals...</div>;

  const isAuth = authService.isAuthenticated();

  return (
    <div className="container">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
        <h2 style={{color: 'white'}}>Animals Database</h2>
        {isAuth && (
          <button onClick={() => setShowCreateModal(true)} className="btn btn-primary btn-small">
            ➕ Add Animal
          </button>
        )}
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search animals..."
          value={filters.q}
          onChange={(e) => handleFilterChange('q', e.target.value)}
        />
      </div>

      <div className="filters">
        <h3>Filters</h3>
        <div className="filters-grid">
          <div className="form-group">
            <label>Category</label>
            <select value={filters.categoryId} onChange={(e) => handleFilterChange('categoryId', e.target.value)}>
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Habitat</label>
            <select value={filters.habitatId} onChange={(e) => handleFilterChange('habitatId', e.target.value)}>
              <option value="">All Habitats</option>
              {habitats.map(hab => (
                <option key={hab.id} value={hab.id}>{hab.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Diet</label>
            <select value={filters.dietId} onChange={(e) => handleFilterChange('dietId', e.target.value)}>
              <option value="">All Diets</option>
              {diets.map(diet => (
                <option key={diet.id} value={diet.id}>{diet.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Conservation Status</label>
            <select value={filters.conservationStatusId} onChange={(e) => handleFilterChange('conservationStatusId', e.target.value)}>
              <option value="">All Statuses</option>
              {statuses.map(status => (
                <option key={status.id} value={status.id}>{status.code} - {status.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {animals.length === 0 ? (
        <div className="empty-state">
          <h2>No animals found</h2>
          <p>Try adjusting your filters</p>
        </div>
      ) : (
        <div className="cards-grid">
          {animals.map(animal => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      )}

      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Animal</h2>
            <form onSubmit={handleCreateAnimal}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  value={newAnimal.name}
                  onChange={(e) => setNewAnimal({...newAnimal, name: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Scientific Name</label>
                <input
                  type="text"
                  value={newAnimal.scientificName}
                  onChange={(e) => setNewAnimal({...newAnimal, scientificName: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={newAnimal.description}
                  onChange={(e) => setNewAnimal({...newAnimal, description: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  value={newAnimal.categoryId}
                  onChange={(e) => setNewAnimal({...newAnimal, categoryId: e.target.value})}
                >
                  <option value="">Select category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Habitat</label>
                <select
                  value={newAnimal.habitatId}
                  onChange={(e) => setNewAnimal({...newAnimal, habitatId: e.target.value})}
                >
                  <option value="">Select habitat</option>
                  {habitats.map(hab => (
                    <option key={hab.id} value={hab.id}>{hab.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Diet</label>
                <select
                  value={newAnimal.dietId}
                  onChange={(e) => setNewAnimal({...newAnimal, dietId: e.target.value})}
                >
                  <option value="">Select diet</option>
                  {diets.map(diet => (
                    <option key={diet.id} value={diet.id}>{diet.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Conservation Status</label>
                <select
                  value={newAnimal.conservationStatusId}
                  onChange={(e) => setNewAnimal({...newAnimal, conservationStatusId: e.target.value})}
                >
                  <option value="">Select status</option>
                  {statuses.map(status => (
                    <option key={status.id} value={status.id}>{status.code} - {status.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Lifespan (years)</label>
                <input
                  type="number"
                  value={newAnimal.lifespan}
                  onChange={(e) => setNewAnimal({...newAnimal, lifespan: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  step="0.01"
                  value={newAnimal.weight}
                  onChange={(e) => setNewAnimal({...newAnimal, weight: e.target.value})}
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn btn-primary">Create Animal</button>
                <button type="button" onClick={() => setShowCreateModal(false)} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
