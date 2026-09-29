import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import StatusBadge from '../../components/StatusBadge';
import Loader from '../../components/Loader';

export default function MyPrescriptions() {
  const [rows, setRows] = useState(null);
  useEffect(() => { api.get('/prescriptions').then((r) => setRows(r.data.data)); }, []);
  if (!rows) return <Loader />;
  if (!rows.length) return <p className="text-sm text-slate-500">No prescriptions yet.</p>;
  return (
    <div className="space-y-4">
      <h2 className="mb-1 text-xl font-bold text-slate-800">My prescriptions</h2>
      {rows.map((rx) => (
        <div key={rx.id} className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-semibold text-slate-800">Dr. {rx.doctor_name}</p>
            <StatusBadge status={rx.status} />
          </div>
          <ul className="space-y-1 text-sm text-slate-600">
            {rx.items.map((it, i) => <li key={i}>{it.medicine} — {it.dosage} {it.duration ? `(${it.duration})` : ''}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
