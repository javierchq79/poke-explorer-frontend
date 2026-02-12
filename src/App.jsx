import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import SearchForm from "./components/SearchForm/SearchForm";
import PokemonCard from "./components/PokemonCard/PokemonCard";
import About from "./components/About/About";
import { getPokemon } from "./utils/pokeApi";

function App() {
  // 1. ESTADOS
  const [pokemonList, setPokemonList] = useState([]); // Lista total de pokémon
  const [visibleCount, setVisibleCount] = useState(3); // Cuántos vemos en pantalla


// 2. CARGA INICIAL (3 Pokémon Aleatorios)
  useEffect(() => {
    // Función para obtener un número entero aleatorio entre min y max
    const getRandomId = () => Math.floor(Math.random() * 1025) + 1;

    // Generamos 3 IDs únicos
    const randomIds = [getRandomId(), getRandomId(), getRandomId()];
    
    Promise.all(randomIds.map((id) => getPokemon(id.toString())))
      .then((data) => {
        setPokemonList(data);
      })
      .catch((err) => console.error("Error al cargar iniciales:", err));
  }, []);

  // 3. MANEJADOR DE BÚSQUEDA
  const handleSearchSubmit = (query) => {
    getPokemon(query)
      .then((data) => {
        // Agregamos el nuevo al inicio y reseteamos el contador a 3 para que se vea el nuevo
        setPokemonList([data, ...pokemonList]);
        setVisibleCount(3); 
      })
      .catch((err) => {
        console.error(err);
        alert("¡Ese Pokémon se escapó! Intenta con otro nombre.");
      });
  };

  // 4. MANEJADOR DE "MOSTRAR MÁS"
  const handleShowMore = () => {
    setVisibleCount((prevCount) => prevCount + 3);
  };

  return (
    <div className="page">
      <Header />
      
      <nav className="nav">
        <Link to="/" className="nav__link">Inicio</Link>
        <Link to="/explorer" className="nav__link">Explorador</Link>
      </nav>

      <Main>
        <Routes>
          <Route path="/" element={<About />} />
          
          <Route 
            path="/explorer" 
            element={
              <>
                <SearchForm onSearch={handleSearchSubmit} />
                
                <div className="pokemon-container">
                  {/* El slice es la clave: corta el arreglo para mostrar solo los necesarios */}
                  {pokemonList.slice(0, visibleCount).map((pokemon, index) => (
                    <PokemonCard key={`${pokemon.id}-${index}`} pokemon={pokemon} />
                  ))}
                </div>

                {/* Botón condicional: solo aparece si hay más pokémon en la lista de los que vemos */}
                {visibleCount < pokemonList.length && (
                  <button 
                    type="button" 
                    className="explorer__more-button" 
                    onClick={handleShowMore}
                  >
                    Mostrar más
                  </button>
                )}
              </>
            } 
          />
        </Routes>
      </Main>

      <Footer />
    </div>
  );
}

export default App;