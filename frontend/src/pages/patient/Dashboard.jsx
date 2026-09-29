import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosInstance';
import Card from '../../components/Card';
import Loader from '../../components/Loader';

export default function PatientDashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    Promise.all([api.get('/appointments'), api.get('/prescriptions'), api.get('/bills')])
      .then(([a, p, b]) => setStats({
        appointments: a.data.data.length,
        prescriptions: p.data.data.length,
        unpaid: b.data.data.filter((x) => x.status === 'unpaid').length,
      }))
      .catch(() => setStats({ appointments: 0, prescriptions: 0, unpaid: 0 }));
  }, []);
  if (!stats) return <Loader />;
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card icon="📅" title="Appointments" value={stats.appointments} />
        <Card icon="💊" title="Prescriptions" value={stats.prescriptions} />
        <Card icon="🧾" title="Unpaid bills" value={stats.unpaid} />
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/patient/book" className="rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">Book an appointment</Link>
        <Link to="/patient/records" className="rounded-xl border border-brand-500 px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50">View my records</Link>
      </div>
    </div>
  );
}
