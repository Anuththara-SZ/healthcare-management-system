import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Loader from '../../components/Loader';

export default function TestRequests() {
  const [rows, setRows] = useState(null);
  useEffect(() => { api.get('/lab/requests?status=requested').then((r) => setRows(r.data.data)); }, []);
  if (!rows) return <Loader />;
  return (
    <div>
      <h2 className="mb-5 text-xl font-bold text-slate-800">Test requests</h2>
      <DataTable rows={rows} empty="No pending requests." columns={[
        { key: 'patient_name', label: 'Patient' }, { key: 'test_name', label: 'Test' },
        { key: 'doctor_name', label: 'Requested by' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      ]} />
    </div>
  );
}
