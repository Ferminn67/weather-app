const BASE_URL = "https://api.weatherapi.com/v1";
const API_KEY = "e38eefb69e1740a3b50210123250211";

export async function getWeatherByCity(city) {
  try {
    const response = await fetch(
      `${BASE_URL}/current.json?key=${API_KEY}&q=${city}&lang=es`
    );

    if (!response.ok) throw new Error("Ciudad no encontrada");

    const data = await response.json();

    // ✅ Normalizamos los datos al formato que usa WeatherCard
    return {
      name: data.location.name,
      country: data.location.country,
      temp: data.current.temp_c,
      description: data.current.condition.text,
      icon: data.current.condition.icon,
      temp_min: data.current.temp_c, // WeatherAPI no trae min/max, repetimos
      temp_max: data.current.temp_c,
      humidity: data.current.humidity,
      wind: data.current.wind_kph
    };

  } catch (error) {
    console.error("Error en API:", error);
    throw error;
  }
}
