import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import Card from '../../components/Card';
import Loader from '../../components/Loader';
import { money } from '../../utils/format';

export default function AdminDashboard() {
  const [r, setR] = useState(null);
  useEffect(() => { api.get('/admin/reports').then((res) => setR(res.data.data)); }, []);
  if (!r) return <Loader />;
  const totalUsers = r.usersByRole.reduce((s, x) => s + x.count, 0);
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card icon="👥" title="Total users" value={totalUsers} />
        <Card icon="💰" title="Total revenue" value={money(r.revenue.total_revenue)} />
        <Card icon="⚠️" title="Low stock medicines" value={r.lowStock.length} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-3 font-semibold text-slate-800">Users by role</h3>
          <ul className="space-y-1 text-sm text-slate-600">{r.usersByRole.map((x) => <li key={x.role} className="flex justify-between capitalize"><span>{x.role.replace('_',' ')}</span><span>{x.count}</span></li>)}</ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-3 font-semibold text-slate-800">Appointments by status</h3>
          <ul className="space-y-1 text-sm text-slate-600">{r.appointmentsByStatus.map((x) => <li key={x.status} className="flex justify-between capitalize"><span>{x.status}</span><span>{x.count}</span></li>)}</ul>
        </div>
      </div>
    </div>
  );
}
