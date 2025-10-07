import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { addGame, fetchGames, updateGame } from '../actions/gamesActions';

const GameForm = ({ isEdit }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const games = useSelector(state => state.games.games);

  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    platform: '',
    releaseYear: '',
    rating: '',
    description: '',
  });

  useEffect(() => {
    if (isEdit && id) {
      const game = games.find(g => g._id === id);
      if (game) {
        setFormData({
          title: game.title,
          genre: game.genre,
          platform: game.platform,
          releaseYear: game.releaseYear,
          rating: game.rating,
          description: game.description,
        });
      } else {
        dispatch(fetchGames());
      }
    }
  }, [isEdit, id, games, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      dispatch(updateGame(id, formData));
    } else {
      dispatch(addGame(formData));
    }
    navigate('/');
  };

  return (
    <div>
      <h2>{isEdit ? 'Edit Game' : 'Add Game'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="genre"
          placeholder="Genre"
          value={formData.genre}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="platform"
          placeholder="Platform"
          value={formData.platform}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="releaseYear"
          placeholder="Release Year"
          value={formData.releaseYear}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="rating"
          placeholder="Rating"
          value={formData.rating}
          onChange={handleChange}
          min="0"
          max="10"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />
        <button type="submit">{isEdit ? 'Update' : 'Add'} Game</button>
      </form>
    </div>
  );
};

export default GameForm;