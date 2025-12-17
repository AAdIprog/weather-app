import { useState, Suspense, lazy } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import Loading from './components/Loading';
import './App.css';

const Spline = lazy(() => import('@splinetool/react-spline'));

const API_KEY = '333beaab35494f04ba453239251712'; // Replace with your weatherapi.com API key
const BASE_URL = 'https://api.weatherapi.com/v1';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getBackgroundClass = () => {
    if (!weatherData) {
      return 'from-slate-950 via-slate-900 to-slate-950';
    }

    const condition = weatherData.current.condition.text.toLowerCase();
    const isDay = weatherData.current.is_day;

    if (!isDay) {
      return 'from-slate-900 via-indigo-950 to-slate-950';
    }

    if (condition.includes('sunny') || condition.includes('clear')) {
      return 'from-cyan-500 via-blue-600 to-indigo-700';
    }
    if (condition.includes('cloud') || condition.includes('overcast')) {
      return 'from-slate-600 via-slate-700 to-slate-800';
    }
    if (condition.includes('rain') || condition.includes('drizzle')) {
      return 'from-slate-700 via-blue-800 to-slate-900';
    }
    if (condition.includes('snow')) {
      return 'from-slate-300 via-blue-200 to-slate-400';
    }
    if (condition.includes('thunder') || condition.includes('storm')) {
      return 'from-slate-800 via-purple-900 to-slate-950';
    }

    return 'from-blue-500 via-blue-600 to-indigo-700';
  };

  const searchWeather = async (city) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${BASE_URL}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(city)}&days=7&aqi=no`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'City not found');
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data. Please try again.');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackgroundClass()} transition-all duration-1000 ease-out relative overflow-hidden`}>
      {/* Spline 3D Background - only show when no weather data */}
      {!weatherData && (
        <div className="absolute inset-0 z-0">
          <Suspense fallback={
            <div className="w-full h-full bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-950" />
          }>
            <Spline
              scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"
              className="w-full h-full"
            />
          </Suspense>
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/30" />
        </div>
      )}

      <div className="container mx-auto px-4 py-8 max-w-6xl relative z-10">
        <SearchBar onSearch={searchWeather} hasWeatherData={!!weatherData} />

        {loading && <Loading />}

        {error && (
          <div className="animate-fade-in max-w-xl mx-auto">
            <div className="bg-red-500/20 backdrop-blur-lg border border-red-500/30 rounded-2xl p-6 text-center">
              <p className="text-red-200 text-lg">⚠️ {error}</p>
              <p className="text-red-300/60 mt-2 text-sm">Please try searching for another city.</p>
            </div>
          </div>
        )}

        {weatherData && !loading && (
          <>
            <CurrentWeather data={weatherData} />
            <Forecast data={weatherData} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;

