export default function ProximityAlert({ location, onExplore, onDismiss }) {
  return (
    <div className="bg-zinc-800 border border-zinc-700 text-white rounded-2xl p-4 shadow-xl animate-slide-in">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <p className="text-xs text-zinc-400 mb-1">
            {Math.round(location.distance)}m away
          </p>
          <p className="font-bold text-base leading-tight">{location.name}</p>
          <p className="text-sm text-zinc-300 mt-1 italic">
            {location.tagline}
          </p>
        </div>
        <button
          onClick={onDismiss}
          className="text-zinc-500 hover:text-white text-xl leading-none"
        >
          ✕
        </button>
      </div>
      <div className="flex gap-2 mt-3">
        <button
          onClick={onExplore}
          className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold py-2 rounded-xl"
        >
          Explore
        </button>
        <button
          onClick={onDismiss}
          className="flex-1 bg-zinc-700 hover:bg-zinc-600 text-white text-sm font-semibold py-2 rounded-xl"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
