import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import DataTable from '../../components/DataTable';
import Loader from '../../components/Loader';
import { dt } from '../../utils/format';

export default function AuditLogs() {
  const [rows, setRows] = useState(null);
  useEffect(() => { api.get('/admin/audit-logs').then((r) => setRows(r.data.data)); }, []);
  if (!rows) return <Loader />;
  return (
    <div>
      <h2 className="mb-5 text-xl font-bold text-slate-800">Audit logs</h2>
      <DataTable rows={rows} columns={[
        { key: 'created_at', label: 'When', render: (r) => dt(r.created_at) }, { key: 'user_name', label: 'User' },
        { key: 'action', label: 'Action' }, { key: 'table_name', label: 'Table' }, { key: 'record_id', label: 'Record' }, { key: 'ip', label: 'IP' },
      ]} />
    </div>
  );
}
