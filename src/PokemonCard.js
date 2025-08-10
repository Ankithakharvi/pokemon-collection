import React from 'react';

export default function PokemonCard({ pokemon, onAdd, onRemove }) {
  return (
    <div className="card">
      <img src={pokemon.image} alt={pokemon.name} />
      <h3>{pokemon.name}</h3>
      <div className="types">
        {pokemon.types.map((t) => (
          <span key={t} className={`type ${t}`}>{t}</span>
        ))}
      </div>
      <div className="stats">
        <p>HP: {pokemon.hp}</p>
        <p>Attack: {pokemon.attack}</p>
        <p>Defense: {pokemon.defense}</p>
      </div>
      {onAdd && <button className="add" onClick={onAdd}>+</button>}
      {onRemove && <button className="remove" onClick={onRemove}>×</button>}
    </div>
  );
}
