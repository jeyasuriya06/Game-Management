import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { deleteGame, fetchGames } from '../actions/gamesActions';

const GameList = () => {
  const dispatch = useDispatch();
  const { games, loading, error } = useSelector(state => state.games);

  useEffect(() => {
    dispatch(fetchGames());
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteGame(id));
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Game List</h2>
      <Link to="/add">Add New Game</Link>
      <ul>
        {games.map(game => (
          <li key={game._id}>
            <Link to={`/game/${game._id}`}>{game.title}</Link>
            <button onClick={() => handleDelete(game._id)}>Delete</button>
            <Link to={`/edit/${game._id}`}>Edit</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GameList;