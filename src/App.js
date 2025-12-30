import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; 
import PlayersList from './PlayersList';

function App() {
  return (
    <div className="App">
      <h1 className="main-title">Cartes des Joueurs FIFA 2025</h1>
      
      <div className="players-container">
        <PlayersList />
      </div>
    </div>
  );
}

export default App;
