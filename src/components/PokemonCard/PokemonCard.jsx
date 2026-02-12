import "./PokemonCard.css";

function PokemonCard({ pokemon }) {
  if (!pokemon) return null;

  return (
    <article className="pokemon-card">
      <p className="pokemon-card__id">#{pokemon.id.toString().padStart(3, '0')}</p>
      <div className="pokemon-card__image-container">
        <img 
          src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default} 
          alt={pokemon.name} 
          className="pokemon-card__image"
        />
      </div>
      <h2 className="pokemon-card__name">{pokemon.name}</h2>
      <div className="pokemon-card__types">
        {pokemon.types.map((typeInfo) => (
          <span key={typeInfo.type.name} className={`pokemon-card__type pokemon-card__type--${typeInfo.type.name}`}>
            {typeInfo.type.name}
          </span>
        ))}
      </div>
    </article>
  );
}

export default PokemonCard;