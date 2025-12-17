export default function Forecast({ data }) {
    if (!data || !data.forecast) return null;

    const forecastDays = data.forecast.forecastday;

    return (
        <div className="mt-10 animate-fade-in-up">
            <h2 className="text-2xl font-bold text-white mb-6 text-center md:text-left">
                {forecastDays.length}-Day Forecast
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
                {forecastDays.map((day, index) => (
                    <ForecastCard key={day.date} day={day} index={index} />
                ))}
            </div>
        </div>
    );
}

function ForecastCard({ day, index }) {
    const date = new Date(day.date);
    const dayName = index === 0 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' });
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    return (
        <div
            className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/10 p-4 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            <p className="text-white font-semibold text-lg mb-1">{dayName}</p>
            <p className="text-white/50 text-xs mb-3">{dateStr}</p>

            <img
                src={day.day.condition.icon}
                alt={day.day.condition.text}
                className="w-14 h-14 mx-auto mb-3 drop-shadow-lg"
            />

            <p className="text-white/70 text-xs mb-3 line-clamp-1">
                {day.day.condition.text}
            </p>

            <div className="flex justify-center gap-2 text-sm">
                <span className="text-white font-bold">{Math.round(day.day.maxtemp_c)}°</span>
                <span className="text-white/50">{Math.round(day.day.mintemp_c)}°</span>
            </div>
        </div>
    );
}
