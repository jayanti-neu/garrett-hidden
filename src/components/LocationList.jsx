import categories from "../data/categories.json";

function getCategoryEmoji(categoryId) {
  const cat = categories.find((c) => c.id === categoryId);
  return cat?.emoji ?? "📍";
}

function getCategoryColor(categoryId) {
  const cat = categories.find((c) => c.id === categoryId);
  return cat?.color ?? "#ffffff";
}

export default function LocationList({ locations, onSelect }) {
  return (
    <div className="absolute inset-0 z-[1500] bg-zinc-900 overflow-y-auto">
      <div className="p-4">
        <h1 className="text-xl font-bold text-white mb-4">All Locations</h1>
        <div className="flex flex-col gap-3">
          {locations.map((loc) => (
            <button
              key={loc.id}
              onClick={() => onSelect(loc)}
              className="bg-zinc-800 rounded-2xl p-4 text-left flex items-start gap-3 active:bg-zinc-700"
            >
              <span className="text-2xl">{getCategoryEmoji(loc.category)}</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">{loc.name}</p>
                <p className="text-sm text-zinc-400 mt-0.5 line-clamp-2">
                  {loc.tagline}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: getCategoryColor(loc.category) + "33",
                      color: getCategoryColor(loc.category),
                    }}
                  >
                    {loc.category}
                  </span>
                  {loc.distance !== undefined && (
                    <span className="text-xs text-zinc-500">
                      {Math.round(loc.distance)}m away
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
