import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Loader from '../../components/Loader';

export default function MyLabReports() {
  const [rows, setRows] = useState(null);
  useEffect(() => { api.get('/lab/requests').then((r) => setRows(r.data.data)); }, []);
  if (!rows) return <Loader />;
  return (
    <div>
      <h2 className="mb-5 text-xl font-bold text-slate-800">My lab reports</h2>
      <DataTable rows={rows} empty="No lab tests requested yet." columns={[
        { key: 'test_name', label: 'Test' }, { key: 'doctor_name', label: 'Requested by' },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        { key: 'result_text', label: 'Result', render: (r) => r.result_text || '—' },
      ]} />
    </div>
  );
}
