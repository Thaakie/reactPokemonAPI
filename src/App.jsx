import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [pokemonInput, setPokemonInput] = useState("");
  const [pokemonImage, setPokemonImage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      setErrorMessage("");
      setPokemonImage("");

      const input = pokemonInput.toLowerCase().trim();

      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${input}`);

      if (!response.ok) {
        throw new Error(`Pokemon not found (${response.status})`);
      }

      const data = await response.json();
      console.log(data);

      setPokemonImage(data.sprites.front_default);
    } catch (error) {
      console.error(error);
      setErrorMessage("Failed to fetch data: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 text-center space-y-4">
        <h1 className="text-2xl font-bold text-gray-800">Pokémon Fetcher</h1>

        <input
          type="text"
          placeholder="Enter Pokémon name or ID"
          value={pokemonInput}
          onChange={(e) => setPokemonInput(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <button onClick={fetchData} disabled={loading} className="w-full bg-indigo-500 text-white py-2 rounded-lg font-semibold hover:bg-indigo-600 active:scale-95 transition disabled:opacity-50">
          {loading ? "Loading..." : "Fetch Pokémon"}
        </button>

        {pokemonImage && <img src={pokemonImage} alt="Pokemon" className="mx-auto w-32 h-32" />}

        {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
      </div>
    </div>
  );
}

export default App;
