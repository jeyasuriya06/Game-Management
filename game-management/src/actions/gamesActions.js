import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/v1/games';



export const fetchGames = () => async (dispatch) => {
  dispatch({ type: 'FETCH_GAMES_REQUEST' });
  try {
    const response = await axios.get(`${API_URL}`);
    dispatch({ type: 'FETCH_GAMES_SUCCESS', payload: response.data });
  } catch (error) {
    dispatch({ type: 'FETCH_GAMES_FAILURE', payload: error.message });
  }
};

export const addGame = (game) => async (dispatch) => {
  try {
    const response = await axios.post(API_URL, game);
    dispatch({ type: 'ADD_GAME_SUCCESS', payload: response.data });
  } catch (error) {
    console.error('Add game error:', error);
  }
};

export const updateGame = (id, game) => async (dispatch) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, game);
    dispatch({ type: 'UPDATE_GAME_SUCCESS', payload: response.data });
  } catch (error) {
    console.error('Update game error:', error);
  }
};

export const deleteGame = (id) => async (dispatch) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    dispatch({ type: 'DELETE_GAME_SUCCESS', payload: id });
  } catch (error) {
    console.error('Delete game error:', error);
  }
};