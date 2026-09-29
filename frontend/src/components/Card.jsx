export default function Card({ title, value, icon, hint }) {
  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
      <div className="mb-2 grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-xl">{icon}</div>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      <p className="text-sm text-slate-500">{title}</p>
      {hint && <p className="mt-1 text-xs text-brand-600">{hint}</p>}
    </div>
  );
}
