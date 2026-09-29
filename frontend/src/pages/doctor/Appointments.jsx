import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Select from '../../components/Select';
import Loader from '../../components/Loader';
import { d } from '../../utils/format';

const NEXT = { pending: 'confirmed', confirmed: 'completed' };

export default function DoctorAppointments() {
  const [rows, setRows] = useState(null);
  const load = () => api.get('/appointments').then((r) => setRows(r.data.data));
  useEffect(() => { load(); }, []);
  const setStatus = async (id, status) => { await api.patch(`/appointments/${id}/status`, { status }); load(); };
  if (!rows) return <Loader />;
  return (
    <div>
      <h2 className="mb-5 text-xl font-bold text-slate-800">Appointments</h2>
      <DataTable rows={rows} columns={[
        { key: 'patient_name', label: 'Patient' }, { key: 'date', label: 'Date', render: (r) => d(r.date) }, { key: 'time', label: 'Time' },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        { key: 'actions', label: 'Update', render: (r) => (
          <Select defaultValue="" onChange={(e) => e.target.value && setStatus(r.id, e.target.value)}>
            <option value="">Change status…</option>
            {['pending','confirmed','completed','cancelled'].map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
        ) },
      ]} />
    </div>
  );
}
