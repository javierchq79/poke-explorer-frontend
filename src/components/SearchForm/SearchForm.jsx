import { useState } from "react";
import "./SearchForm.css";

function SearchForm({ onSearch }) {
  const [pokemonName, setPokemonName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pokemonName.trim()) {
      onSearch(pokemonName);
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-form__input"
        placeholder="Busca un Pokémon (ej. Pikachu)..."
        value={pokemonName}
        onChange={(e) => setPokemonName(e.target.value)}
        required
      />
      <button type="submit" className="search-form__button">
        ¡Atrapalo!
      </button>
    </form>
  );
}

export default SearchForm;