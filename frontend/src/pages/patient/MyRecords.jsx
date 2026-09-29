import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axiosInstance';
import DataTable from '../../components/DataTable';
import Loader from '../../components/Loader';
import { dt } from '../../utils/format';

export default function MyRecords() {
  const { user } = useAuth();
  const [rows, setRows] = useState(null);
  useEffect(() => { api.get(`/records/patient/${user.profileId}`).then((r) => setRows(r.data.data)); }, [user.profileId]);
  if (!rows) return <Loader />;
  return (
    <div>
      <h2 className="mb-5 text-xl font-bold text-slate-800">My medical records</h2>
      <DataTable rows={rows} empty="No medical records yet." columns={[
        { key: 'doctor_name', label: 'Doctor' }, { key: 'diagnosis', label: 'Diagnosis' },
        { key: 'notes', label: 'Notes' }, { key: 'created_at', label: 'Date', render: (r) => dt(r.created_at) },
      ]} />
    </div>
  );
}
