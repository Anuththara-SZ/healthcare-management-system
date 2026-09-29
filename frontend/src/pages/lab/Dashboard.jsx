import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import Card from '../../components/Card';
import Loader from '../../components/Loader';

export default function LabDashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => { api.get('/lab/requests').then((r) => setStats({
    requested: r.data.data.filter((x) => x.status === 'requested').length,
    completed: r.data.data.filter((x) => x.status === 'completed').length,
  })); }, []);
  if (!stats) return <Loader />;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card icon="🧪" title="Pending requests" value={stats.requested} />
      <Card icon="✅" title="Completed" value={stats.completed} />
    </div>
  );
}
