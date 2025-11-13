import React, { memo } from "react";
import type { Pokemon } from "../types";

interface Props {
  pokemon: Pokemon;
  isSelected: boolean;
  onSelect: () => void;
  onClose: () => void;
}

const getHpColorClass = (hp: number) => {
  if (hp <= 40) return "red";
  if (hp <= 70) return "orange";
  return "green";
};

const PokemonCard: React.FC<Props> = ({ pokemon, isSelected, onSelect, onClose }) => {
  const createdAt = pokemon.created_at ? new Date(pokemon.created_at).toLocaleString() : "N/A";
  const updatedAt = pokemon.updated_at ? new Date(pokemon.updated_at).toLocaleString() : "N/A";

  return (
    <div
      className={`pokemon-card ${isSelected ? "selected" : ""}`}
      onClick={onSelect}
    >
      {isSelected && (
        <button
          className="close-btn"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          &times;
        </button>
      )}
      <div className="image-wrapper">
        <img
          src={pokemon.image_url}
          alt={pokemon.name}
          className="pokemon-image"
        />
      </div>
      <h2 className="pokemon-name">{pokemon.name}</h2>
      {isSelected && (
        <div className="pokemon-details">
          <p>
            <span className="label">HP:</span>
            <span className={`value hp-value ${getHpColorClass(pokemon.hp || 0)}`}>
              {pokemon.hp ?? "N/A"}
            </span>
          </p>
          <p>
            <span className="label">Created At:</span>
            <span className="value">{createdAt}</span>
          </p>
          <p>
            <span className="label">Updated At:</span>
            <span className="value">{updatedAt}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default memo(PokemonCard);
