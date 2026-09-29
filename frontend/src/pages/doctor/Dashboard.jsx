import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import Card from '../../components/Card';
import Loader from '../../components/Loader';

export default function DoctorDashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    api.get('/appointments').then((r) => {
      const rows = r.data.data;
      setStats({ total: rows.length, pending: rows.filter((a) => a.status === 'pending').length,
        today: rows.filter((a) => a.date === new Date().toISOString().slice(0, 10)).length });
    });
  }, []);
  if (!stats) return <Loader />;
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card icon="📅" title="Total appointments" value={stats.total} />
      <Card icon="⏳" title="Pending confirmation" value={stats.pending} />
      <Card icon="🗓️" title="Today" value={stats.today} />
    </div>
  );
}
