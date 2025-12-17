import { useState } from 'react';

export default function SearchBar({ onSearch, hasWeatherData }) {
    const [city, setCity] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (city.trim()) {
            onSearch(city.trim());
        }
    };

    return (
        <div className={`w-full transition-all duration-700 ease-out ${hasWeatherData ? 'mb-8' : 'min-h-[60vh] flex items-center justify-center'}`}>
            <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto px-4">
                <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                    <div className="relative flex items-center bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden shadow-2xl">
                        <input
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Search for a city..."
                            className="flex-1 px-6 py-5 bg-transparent text-white placeholder-white/50 text-lg focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="px-6 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 flex items-center gap-2"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <span className="hidden sm:inline">Search</span>
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
