import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosInstance';
import DataTable from '../../components/DataTable';
import Loader from '../../components/Loader';

export default function PatientList() {
  const [rows, setRows] = useState(null);
  useEffect(() => { api.get('/patients').then((r) => setRows(r.data.data)); }, []);
  if (!rows) return <Loader />;
  return (
    <div>
      <h2 className="mb-5 text-xl font-bold text-slate-800">Patient list</h2>
      <DataTable rows={rows} columns={[
        { key: 'name', label: 'Name' }, { key: 'phone', label: 'Phone' }, { key: 'blood_group', label: 'Blood group' },
        { key: 'view', label: '', render: (r) => <Link to={`/doctor/patients/${r.id}`} className="text-brand-600 hover:underline">View</Link> },
      ]} />
    </div>
  );
}
