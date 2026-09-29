import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Loader from '../../components/Loader';
import { d } from '../../utils/format';

export default function MyAppointments() {
  const [rows, setRows] = useState(null);
  useEffect(() => { api.get('/appointments').then((r) => setRows(r.data.data)); }, []);
  if (!rows) return <Loader />;
  return (
    <div>
      <h2 className="mb-5 text-xl font-bold text-slate-800">My appointments</h2>
      <DataTable rows={rows} columns={[
        { key: 'doctor_name', label: 'Doctor' }, { key: 'department', label: 'Department' },
        { key: 'date', label: 'Date', render: (r) => d(r.date) }, { key: 'time', label: 'Time' },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        { key: 'reason', label: 'Reason' },
      ]} />
    </div>
  );
}
