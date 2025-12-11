import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api, authService } from '../api';

function AnimalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [animal, setAnimal] = useState(null);
  const [comments, setComments] = useState([]);
  const [likes, setLikes] = useState({ count: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [showSightingModal, setShowSightingModal] = useState(false);
  const [sighting, setSighting] = useState({ location: '', date: '', notes: '' });
  const isAuth = authService.isAuthenticated();

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [animalData, commentsData, likesData] = await Promise.all([
        api.getAnimal(id),
        api.getComments(id),
        api.getLikes(id)
      ]);
      setAnimal(animalData);
      setComments(commentsData);
      setLikes(likesData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!isAuth) return navigate('/login');
    try {
      await api.toggleLike(Number(id));
      const likesData = await api.getLikes(id);
      setLikes(likesData);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleFavorite = async () => {
    if (!isAuth) return navigate('/login');
    try {
      await api.toggleFavorite(Number(id));
      alert('Favorite toggled!');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!isAuth) return navigate('/login');
    try {
      await api.createComment({ animalId: Number(id), text: newComment });
      setNewComment('');
      const commentsData = await api.getComments(id);
      setComments(commentsData);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await api.deleteComment(commentId);
      setComments(comments.filter(c => c.id !== commentId));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleSightingSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.createSighting({ ...sighting, animalId: Number(id) });
      setShowSightingModal(false);
      setSighting({ location: '', date: '', notes: '' });
      alert('Sighting created!');
    } catch (err) {
      alert(err.message);
    }
  };

  const getEmoji = (categoryName) => {
    const map = {
      'Mammals': '🦁',
      'Birds': '🦅',
      'Reptiles': '🐊',
      'Fish': '🐟'
    };
    return map[categoryName] || '🦘';
  };

  if (loading) return <div className="container loading">Loading...</div>;
  if (error) return <div className="container error">{error}</div>;
  if (!animal) return <div className="container">Animal not found</div>;

  return (
    <div className="container">
      <div className="animal-detail">
        <div className="animal-header">
          <div className="animal-image">
            {animal.image ? <img src={animal.image} alt={animal.name} /> : getEmoji(animal.category?.name)}
          </div>
          <div className="animal-info">
            <h1>{animal.name}</h1>
            {animal.scientificName && <p className="scientific">{animal.scientificName}</p>}
            <p>{animal.description}</p>

            <div className="animal-stats">
              {animal.category && (
                <div className="stat">
                  <div className="stat-label">Category</div>
                  <div className="stat-value">{animal.category.name}</div>
                </div>
              )}
              {animal.habitat && (
                <div className="stat">
                  <div className="stat-label">Habitat</div>
                  <div className="stat-value">{animal.habitat.name}</div>
                </div>
              )}
              {animal.diet && (
                <div className="stat">
                  <div className="stat-label">Diet</div>
                  <div className="stat-value">{animal.diet.name}</div>
                </div>
              )}
              {animal.conservationStatus && (
                <div className="stat">
                  <div className="stat-label">Conservation Status</div>
                  <div className="stat-value">{animal.conservationStatus.name} ({animal.conservationStatus.code})</div>
                </div>
              )}
              {animal.lifespan && (
                <div className="stat">
                  <div className="stat-label">Lifespan</div>
                  <div className="stat-value">{animal.lifespan} years</div>
                </div>
              )}
              {animal.weight && (
                <div className="stat">
                  <div className="stat-label">Weight</div>
                  <div className="stat-value">{animal.weight} kg</div>
                </div>
              )}
            </div>

            {isAuth && (
              <div className="actions">
                <button onClick={handleLike} className="btn btn-primary btn-small">
                  ❤️ Like ({likes.count})
                </button>
                <button onClick={handleFavorite} className="btn btn-secondary btn-small">
                  ⭐ Favorite
                </button>
                <button onClick={() => setShowSightingModal(true)} className="btn btn-secondary btn-small">
                  📍 Add Sighting
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="comments-section">
          <h3>Comments ({comments.length})</h3>
          
          {isAuth && (
            <form onSubmit={handleCommentSubmit} style={{marginBottom: '1.5rem'}}>
              <div className="form-group">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-small">Post Comment</button>
            </form>
          )}

          {comments.map(comment => (
            <div key={comment.id} className="comment">
              <div className="comment-header">
                <span className="comment-author">{comment.user?.username}</span>
                <span className="comment-date">{new Date(comment.createdAt).toLocaleDateString()}</span>
              </div>
              <p>{comment.text}</p>
              {isAuth && comment.userId === authService.getUser()?.id && (
                <button onClick={() => handleDeleteComment(comment.id)} className="btn btn-danger btn-small" style={{marginTop: '0.5rem'}}>
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {showSightingModal && (
        <div className="modal-overlay" onClick={() => setShowSightingModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add Sighting</h2>
            <form onSubmit={handleSightingSubmit}>
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  value={sighting.location}
                  onChange={(e) => setSighting({...sighting, location: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  value={sighting.date}
                  onChange={(e) => setSighting({...sighting, date: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Notes</label>
                <textarea
                  value={sighting.notes}
                  onChange={(e) => setSighting({...sighting, notes: e.target.value})}
                />
              </div>
              <div className="modal-actions">
                <button type="submit" className="btn btn-primary">Add Sighting</button>
                <button type="button" onClick={() => setShowSightingModal(false)} className="btn btn-secondary">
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

export default AnimalDetail;
