export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="flex items-center gap-3 py-10 justify-center text-slate-500">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-300 border-t-brand-600"></span>
      {label}
    </div>
  );
}
