import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import DataTable from '../../components/DataTable';
import Loader from '../../components/Loader';
import { dt } from '../../utils/format';

export default function Reports() {
  const [r, setR] = useState(null);
  useEffect(() => { api.get('/admin/reports').then((res) => setR(res.data.data)); }, []);
  if (!r) return <Loader />;
  return (
    <div className="space-y-8">
      <h2 className="text-xl font-bold text-slate-800">Reports</h2>
      <div>
        <h3 className="mb-3 font-semibold text-slate-700">Low stock medicines</h3>
        <DataTable rows={r.lowStock} empty="All medicines are well stocked." columns={[{ key: 'name', label: 'Medicine' }, { key: 'stock_qty', label: 'Stock' }]} />
      </div>
      <div>
        <h3 className="mb-3 font-semibold text-slate-700">Recently registered users</h3>
        <DataTable rows={r.recentUsers} columns={[{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }, { key: 'created_at', label: 'Registered', render: (x) => dt(x.created_at) }]} />
      </div>
    </div>
  );
}
