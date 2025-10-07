import { applyMiddleware, combineReducers, createStore } from 'redux';
import { thunk } from 'redux-thunk';
import gamesReducer from '../reducers/gamesReducer';

const rootReducer = combineReducers({
  games: gamesReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;