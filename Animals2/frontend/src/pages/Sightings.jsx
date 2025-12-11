import { useState, useEffect } from 'react';
import { api } from '../api';

function Sightings() {
  const [sightings, setSightings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadSightings();
  }, []);

  const loadSightings = async () => {
    try {
      setLoading(true);
      const data = await api.getSightings();
      setSightings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this sighting?')) return;
    try {
      await api.deleteSighting(id);
      setSightings(sightings.filter(s => s.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className="container loading">Loading sightings...</div>;
  if (error) return <div className="container error">{error}</div>;

  return (
    <div className="container">
      <h2 style={{color: 'white', marginBottom: '2rem'}}>Animal Sightings</h2>

      {sightings.length === 0 ? (
        <div className="empty-state">
          <h2>No sightings yet</h2>
          <p>Visit an animal page to add your first sighting!</p>
        </div>
      ) : (
        <div className="cards-grid">
          {sightings.map(sighting => (
            <div key={sighting.id} className="card" style={{cursor: 'default'}}>
              <div className="card-content">
                <h3>{sighting.animal?.name}</h3>
                <p><strong>Location:</strong> {sighting.location}</p>
                <p><strong>Date:</strong> {new Date(sighting.date).toLocaleDateString()}</p>
                {sighting.notes && <p><strong>Notes:</strong> {sighting.notes}</p>}
                <p style={{fontSize: '0.85rem', color: '#666', marginTop: '0.5rem'}}>
                  By: {sighting.user?.username}
                </p>
                <button 
                  onClick={() => handleDelete(sighting.id)} 
                  className="btn btn-danger btn-small"
                  style={{marginTop: '1rem'}}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Sightings;
