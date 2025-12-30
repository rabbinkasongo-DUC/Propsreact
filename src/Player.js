import React from 'react';
import { Card } from 'react-bootstrap';
import './App.css';

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  return (
    <Card className="player-card">
      <Card.Img 
        variant="top" 
        src={imageUrl} 
        className="player-img" 
      />
      <Card.Body>
        <Card.Title style={{ fontWeight: 'bold' }}>{name}</Card.Title>
        <Card.Text>
          <strong>Équipe:</strong> {team} <br />
          <strong>Nationalité:</strong> {nationality} <br />
          <strong>Numéro:</strong> {jerseyNumber} <br />
          <strong>Âge:</strong> {age} ans
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

Player.defaultProps = {
  name: "Joueur Inconnu",
  team: "Équipe libre",
  nationality: "Inconnue",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "via.placeholder.com"
};

export default Player;
