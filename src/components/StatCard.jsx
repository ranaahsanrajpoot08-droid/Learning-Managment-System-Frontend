export default function StatCard({ icon: Icon, label, value, color = "primary", trend }) {
  const colors = {
    primary: "bg-primary-50 text-primary-600",
    green: "bg-emerald-50 text-emerald-600",
    yellow: "bg-amber-50 text-amber-600",
    red: "bg-rose-50 text-rose-600",
  };
  return (
    <div className="card p-5 flex items-center gap-4">
      <div className={`p-3 rounded-xl ${colors[color]}`}>
        <Icon className="text-2xl" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-slate-500">{label}</p>
        <h3 className="text-2xl font-bold">{value}</h3>
        {trend && <p className="text-xs text-emerald-600 mt-0.5">{trend}</p>}
      </div>
    </div>
  );
}