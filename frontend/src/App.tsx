import React, { useEffect, useState, useMemo } from "react";
import "./App.css";
import type { Pokemon } from "./types";
import PokemonCard from "./components/PokemonCard";
import SearchBar from "./components/SearchBar";
import SortSelector from "./components/SortSelector";

function App() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<"name" | "hp">("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedPokemonId, setSelectedPokemonId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/pokemons")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setPokemons(Array.isArray(data) ? data : []))
      .catch(() => setPokemons([]))
      .finally(() => setLoading(false));
  }, []);

  const handleClickOutside = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).classList.contains("grid-wrapper")) {
      setSelectedPokemonId(null);
    }
  };

  const displayedPokemons = useMemo(() => {
    return pokemons
      .filter((p) => p.name?.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        const compare =
          sortKey === "name"
            ? (a.name || "").localeCompare(b.name || "")
            : (a.hp || 0) - (b.hp || 0);
        return sortOrder === "asc" ? compare : -compare;
      });
  }, [pokemons, search, sortKey, sortOrder]);

  return (
    <div className="app-container">
      <div className="header-container">
        <h1 className="app-title">Pokemon Gallery</h1>
        <div className="controls-container">
          <SearchBar search={search} setSearch={setSearch} />
          <SortSelector
            sortKey={sortKey}
            sortOrder={sortOrder}
            setSortKey={setSortKey}
            setSortOrder={setSortOrder}
          />
        </div>
      </div>

      <div
        className={`grid-wrapper ${selectedPokemonId ? "overlay" : ""}`}
        onClick={handleClickOutside}
      >
        {loading && (
          <div className="spinner-container">
            <div className="spinner"></div>
          </div>
        )}

        {!loading && displayedPokemons.length === 0 && (
          <div className="no-data">No Pokémon available.</div>
        )}

        <div className={`grid-container ${selectedPokemonId ? "has-selected" : ""}`}>
          {displayedPokemons.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              isSelected={selectedPokemonId === pokemon.id}
              onSelect={() =>
                setSelectedPokemonId(
                  selectedPokemonId === pokemon.id ? null : pokemon.id
                )
              }
              onClose={() => setSelectedPokemonId(null)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
