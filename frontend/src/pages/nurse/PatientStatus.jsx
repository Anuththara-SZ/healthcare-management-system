import { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
import Select from '../../components/Select';
import DataTable from '../../components/DataTable';
import Loader from '../../components/Loader';
import { dt } from '../../utils/format';

export default function PatientStatus() {
  const [patients, setPatients] = useState([]);
  const [selected, setSelected] = useState('');
  const [vitals, setVitals] = useState(null);
  useEffect(() => { api.get('/patients').then((r) => setPatients(r.data.data)); }, []);
  useEffect(() => { if (selected) api.get(`/vitals/patient/${selected}`).then((r) => setVitals(r.data.data)); }, [selected]);

  return (
    <div>
      <h2 className="mb-5 text-xl font-bold text-slate-800">Patient status</h2>
      <Select className="mb-5 max-w-xs" value={selected} onChange={(e) => setSelected(e.target.value)}>
        <option value="">Select a patient</option>
        {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </Select>
      {selected && (vitals ? (
        <DataTable rows={vitals} empty="No vitals recorded for this patient yet." columns={[
          { key: 'recorded_at', label: 'Recorded', render: (r) => dt(r.recorded_at) },
          { key: 'temperature', label: 'Temp (°C)' }, { key: 'bp', label: 'BP' }, { key: 'pulse', label: 'Pulse' }, { key: 'weight', label: 'Weight (kg)' },
        ]} />
      ) : <Loader />)}
    </div>
  );
}
