import { Link } from 'react-router-dom';

function AnimalCard({ animal }) {
  const getEmoji = (categoryName) => {
    const map = {
      1: '🦁',
      2: '🦅',
      3: '🐊',
      4: '🐟'
    };
    return map[categoryName] || '🦘';
  };

  return (
    <Link to={`/animals/${animal.id}`} className="card">
      <div className="card-image">
        {animal.image ? <img src={animal.image} alt={animal.name} /> : getEmoji(animal.categoryId)}
      </div>
      <div className="card-content">
        <h3>{animal.name}</h3>
        {animal.scientificName && <p className="scientific" style={{fontStyle: 'italic', fontSize: '0.9rem', color: '#666'}}>{animal.scientificName}</p>}
        <p>{animal.description?.substring(0, 100)}...</p>
        <div className="card-tags">
          {animal.category && <span className="tag">{animal.category.name}</span>}
          {animal.habitat && <span className="tag">{animal.habitat.name}</span>}
          {animal.conservationStatus && (
            <span className={`tag ${animal.conservationStatus.code === 'EN' || animal.conservationStatus.code === 'CR' ? 'tag-endangered' : animal.conservationStatus.code === 'VU' ? 'tag-vulnerable' : ''}`}>
              {animal.conservationStatus.code}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default AnimalCard;
