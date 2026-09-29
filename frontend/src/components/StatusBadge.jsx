const MAP = {
  pending: 'bg-amber-100 text-amber-700', confirmed: 'bg-sky-100 text-sky-700',
  completed: 'bg-emerald-100 text-emerald-700', cancelled: 'bg-red-100 text-red-700',
  dispensed: 'bg-emerald-100 text-emerald-700', requested: 'bg-amber-100 text-amber-700',
  unpaid: 'bg-red-100 text-red-700', paid: 'bg-emerald-100 text-emerald-700',
  active: 'bg-emerald-100 text-emerald-700', inactive: 'bg-slate-200 text-slate-600',
};
export default function StatusBadge({ status }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${MAP[status] || 'bg-slate-100 text-slate-600'}`}>{status}</span>;
}
