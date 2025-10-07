import { Route, Routes } from 'react-router-dom';
import './App.css';
import GameDetail from './components/GameDetail';
import GameForm from './components/GameForm';
import GameList from './components/GameList';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<GameList />} />
        <Route path="/game/:id" element={<GameDetail />} />
        <Route path="/add" element={<GameForm isEdit={false} />} />
        <Route path="/edit/:id" element={<GameForm isEdit={true} />} />
      </Routes>
    </div>
  );
}

export default App;
