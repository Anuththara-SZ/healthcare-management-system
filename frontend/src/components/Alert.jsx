export default function Alert({ type = 'info', children }) {
  const styles = {
    info: 'bg-brand-50 text-brand-800 border-brand-200',
    error: 'bg-red-50 text-red-700 border-red-200',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };
  if (!children) return null;
  return <div className={`rounded-lg border px-4 py-2.5 text-sm ${styles[type]}`}>{children}</div>;
}
