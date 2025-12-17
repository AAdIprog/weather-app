export default function CurrentWeather({ data }) {
    if (!data) return null;

    const { location, current } = data;

    return (
        <div className="animate-fade-in">
            <div className="text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {location.name}
                </h1>
                <p className="text-white/70 text-lg">
                    {location.region && `${location.region}, `}{location.country}
                </p>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 mb-8 shadow-2xl">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <img
                            src={current.condition.icon.replace('64x64', '128x128')}
                            alt={current.condition.text}
                            className="w-28 h-28 drop-shadow-2xl"
                        />
                        <div>
                            <div className="text-6xl md:text-7xl font-light text-white">
                                {Math.round(current.temp_c)}°
                            </div>
                            <div className="text-white/70 text-sm">
                                {Math.round(current.temp_f)}°F
                            </div>
                        </div>
                    </div>

                    <div className="text-center md:text-right">
                        <p className="text-2xl text-white font-medium mb-1">
                            {current.condition.text}
                        </p>
                        <p className="text-white/60">
                            Feels like {Math.round(current.feelslike_c)}°C
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <WeatherCard
                    icon="💧"
                    label="Humidity"
                    value={`${current.humidity}%`}
                />
                <WeatherCard
                    icon="💨"
                    label="Wind Speed"
                    value={`${current.wind_kph} km/h`}
                />
                <WeatherCard
                    icon="🌡️"
                    label="Pressure"
                    value={`${current.pressure_mb} mb`}
                />
                <WeatherCard
                    icon="👁️"
                    label="Visibility"
                    value={`${current.vis_km} km`}
                />
            </div>
        </div>
    );
}

function WeatherCard({ icon, label, value }) {
    return (
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/10 p-4 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105">
            <div className="text-3xl mb-2">{icon}</div>
            <p className="text-white/60 text-sm mb-1">{label}</p>
            <p className="text-white font-semibold text-lg">{value}</p>
        </div>
    );
}
