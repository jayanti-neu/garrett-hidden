import categories from "../data/categories.json";

function getCategoryColor(categoryId) {
  const cat = categories.find((c) => c.id === categoryId);
  return cat?.color ?? "#ffffff";
}

function getCategoryEmoji(categoryId) {
  const cat = categories.find((c) => c.id === categoryId);
  return cat?.emoji ?? "📍";
}

export default function LocationDetail({ location, onClose }) {
  const color = getCategoryColor(location.category);
  const emoji = getCategoryEmoji(location.category);

  return (
    <div className="absolute inset-0 z-[2000] bg-zinc-900 overflow-y-auto">
      {/* Hero */}
      <div
        className="relative h-48 flex items-end p-5"
        style={{
          background: `linear-gradient(to bottom, ${color}33, ${color}99)`,
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-white bg-black/40 rounded-full w-9 h-9 flex items-center justify-center text-lg"
        >
          ←
        </button>
        <div>
          <span className="text-4xl">{emoji}</span>
          <h1 className="text-2xl font-bold text-white mt-1">
            {location.name}
          </h1>
          <p className="text-sm text-white/80 italic mt-1">
            {location.tagline}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-6">
        {/* Story */}
        <section>
          <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
            The Story
          </h2>
          <p className="text-zinc-200 leading-relaxed">{location.story}</p>
        </section>

        {/* What to look for */}
        {location.whatToLookFor && (
          <section>
            <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
              What to Look For
            </h2>
            <p className="text-zinc-200 leading-relaxed">
              {location.whatToLookFor}
            </p>
          </section>
        )}

        {/* Human story */}
        {location.humanStory && (
          <section>
            <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
              Human Story
            </h2>
            <p className="text-zinc-200 leading-relaxed">
              {location.humanStory}
            </p>
          </section>
        )}

        {/* Open mystery */}
        {location.openMystery && (
          <section>
            <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
              Open Mystery
            </h2>
            <p className="text-zinc-200 leading-relaxed">
              {location.openMystery}
            </p>
          </section>
        )}

        {/* Seasonal note */}
        {location.seasonalNote && (
          <section>
            <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
              Best Season
            </h2>
            <p className="text-zinc-200 leading-relaxed">
              {location.seasonalNote}
            </p>
          </section>
        )}

        {/* Practical info */}
        {location.practicalInfo && (
          <section>
            <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-3">
              Practical Info
            </h2>
            <div className="flex flex-col gap-2">
              {Object.entries(location.practicalInfo).map(([key, value]) => (
                <div key={key} className="flex gap-3">
                  <span className="text-zinc-500 text-sm capitalize w-24 shrink-0">
                    {key}
                  </span>
                  <span className="text-zinc-200 text-sm">{value}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tags */}
        {location.tags?.length > 0 && (
          <section>
            <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
              Tags
            </h2>
            <div className="flex flex-wrap gap-2">
              {location.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-zinc-800 text-zinc-300 text-xs px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Open in Maps */}
        <a
          href={`https://maps.google.com/?q=${location.lat},${location.lng}`}
          target="_blank"
          rel="noreferrer"
          className="block text-center bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold py-3 rounded-xl"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
