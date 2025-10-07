const initialState = {
  games: [],
  loading: false,
  error: null,
};

const gamesReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_GAMES_REQUEST':
      return { ...state, loading: true };
    case 'FETCH_GAMES_SUCCESS':
      return { ...state, loading: false, games: action.payload };
    case 'FETCH_GAMES_FAILURE':
      return { ...state, loading: false, error: action.payload };
    case 'ADD_GAME_SUCCESS':
      return { ...state, games: [...state.games, action.payload] };
    case 'UPDATE_GAME_SUCCESS':
      return {
        ...state,
        games: state.games.map(game =>
          game._id === action.payload._id ? action.payload : game
        ),
      };
    case 'DELETE_GAME_SUCCESS':
      return {
        ...state,
        games: state.games.filter(game => game._id !== action.payload),
      };
    default:
      return state;
  }
};

export default gamesReducer;