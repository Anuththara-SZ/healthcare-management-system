export default function Select({ label, error, children, className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>}
      <select
        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition bg-white
          ${error ? 'border-red-400' : 'border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100'} ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
