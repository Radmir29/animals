import { useState, useEffect } from 'react';
import { api } from '../api';
import AnimalCard from '../components/AnimalCard';

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      setLoading(true);
      const data = await api.getFavorites();
      setFavorites(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container loading">Loading favorites...</div>;
  if (error) return <div className="container error">{error}</div>;

  return (
    <div className="container">
      <h2 style={{color: 'white', marginBottom: '2rem'}}>My Favorite Animals</h2>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <h2>No favorites yet</h2>
          <p>Start adding animals to your favorites!</p>
        </div>
      ) : (
        <div className="cards-grid">
          {favorites.map(animal => (
            <AnimalCard key={animal.id} animal={animal} />
))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
