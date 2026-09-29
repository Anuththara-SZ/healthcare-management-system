import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import Card from '../../components/Card';
import Loader from '../../components/Loader';

export default function PharmacistDashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    Promise.all([api.get('/prescriptions'), api.get('/medicines')]).then(([p, m]) => setStats({
      pending: p.data.data.filter((x) => x.status === 'pending').length,
      lowStock: m.data.data.filter((x) => x.stock_qty < 20).length,
    }));
  }, []);
  if (!stats) return <Loader />;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card icon="💊" title="Pending prescriptions" value={stats.pending} />
      <Card icon="⚠️" title="Low stock medicines" value={stats.lowStock} />
    </div>
  );
}
