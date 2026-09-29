import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 p-6 text-center">
      <div>
        <p className="text-6xl font-bold text-brand-300">404</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-800">Page not found</h1>
        <Link to="/" className="mt-6 inline-block rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">Go home</Link>
      </div>
    </div>
  );
}
