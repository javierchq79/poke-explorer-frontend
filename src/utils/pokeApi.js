// src/utils/pokeApi.js

const BASE_URL = "https://pokeapi.co/api/v2";

/**
 * Función auxiliar para revisar la respuesta de la API
 */
const checkResponse = (res) => {
  if (res.ok) {
    return res.json();
  }
  return Promise.reject(`Error: ${res.status}`);
};

/**
 * Obtiene los datos de un Pokémon por nombre o ID
 * @param {string} query - El nombre o número del Pokémon
 */
export const getPokemon = (query) => {
  // Usamos trim() y toLowerCase() para evitar errores por espacios o mayúsculas
  return fetch(`${BASE_URL}/pokemon/${query.toLowerCase().trim()}`)
    .then(checkResponse);
};