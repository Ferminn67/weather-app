import { useWeather } from "./hooks/useWeather";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import "./App.css";

function App() {
  const { weather, loading, error, fetchWeather } = useWeather();

  return (
    <div className="app-container">
      <h1>Weather App</h1>

      <SearchBar onSearch={fetchWeather} />

      {loading && <Loader />}
      {error && <p className="error">{error}</p>}

      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;
