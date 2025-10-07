import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { fetchGames } from '../actions/gamesActions';

const GameDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const games = useSelector(state => state.games.games);

  useEffect(() => {
    if (!games.length) {
      dispatch(fetchGames());
    }
  }, [dispatch, games.length]);

  const game = games.find(g => g._id === id);

  if (!game) return <p>Loading...</p>;

  return (
    <div>
      <h2>{game.title}</h2>
      <p><strong>Genre:</strong> {game.genre}</p>
      <p><strong>Platform:</strong> {game.platform}</p>
      <p><strong>Release Year:</strong> {game.releaseYear}</p>
      <p><strong>Rating:</strong> {game.rating}</p>
      <p><strong>Description:</strong> {game.description}</p>
      <Link to="/">Back to List</Link>
      <Link to={`/edit/${game._id}`}>Edit</Link>
    </div>
  );
};

export default GameDetail;