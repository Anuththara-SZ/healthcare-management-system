import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import { money } from '../../utils/format';

export default function MyBills() {
  const [rows, setRows] = useState(null);
  const load = () => api.get('/bills').then((r) => setRows(r.data.data));
  useEffect(() => { load(); }, []);
  const pay = async (id) => { await api.patch(`/bills/${id}/pay`, { method: 'card' }); load(); };
  if (!rows) return <Loader />;
  if (!rows.length) return <p className="text-sm text-slate-500">No bills yet.</p>;
  return (
    <div className="space-y-4">
      <h2 className="mb-1 text-xl font-bold text-slate-800">My bills</h2>
      {rows.map((b) => (
        <div key={b.id} className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-semibold text-slate-800">Bill #{b.id} — {money(b.total)}</p>
            <StatusBadge status={b.status} />
          </div>
          <ul className="mb-3 space-y-1 text-sm text-slate-600">
            {b.items.map((it, i) => <li key={i} className="flex justify-between"><span>{it.description}</span><span>{money(it.amount)}</span></li>)}
          </ul>
          {b.status === 'unpaid' && <Button onClick={() => pay(b.id)}>Pay now</Button>}
        </div>
      ))}
    </div>
  );
}
