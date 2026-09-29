import { Link } from 'react-router-dom';
export default function Unauthorized() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 p-6 text-center">
      <div>
        <p className="text-6xl">🚫</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-800">Access denied</h1>
        <p className="mt-2 text-slate-500">Your role does not have permission to view this page.</p>
        <Link to="/" className="mt-6 inline-block rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">Go home</Link>
      </div>
    </div>
  );
}
