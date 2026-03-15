const messages = {
  idle: { label: "GPS idle", color: "bg-zinc-600" },
  searching: { label: "Locating...", color: "bg-yellow-500" },
  active: { label: "GPS active", color: "bg-emerald-500" },
  denied: { label: "GPS denied", color: "bg-red-500" },
  error: { label: "GPS error", color: "bg-red-500" },
};

export default function GpsStatus({ status }) {
  const { label, color } = messages[status] ?? messages.idle;

  return (
    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800 text-xs text-white">
      <span className={`w-2 h-2 rounded-full ${color}`} />
      {label}
    </div>
  );
}
