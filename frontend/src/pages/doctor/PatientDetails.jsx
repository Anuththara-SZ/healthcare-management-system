import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axiosInstance';
import Loader from '../../components/Loader';
import { dt } from '../../utils/format';

export default function PatientDetails() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [records, setRecords] = useState([]);
  useEffect(() => {
    api.get(`/patients/${id}`).then((r) => setPatient(r.data.data));
    api.get(`/records/patient/${id}`).then((r) => setRecords(r.data.data));
  }, [id]);
  if (!patient) return <Loader />;
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-bold text-slate-800">{patient.name}</h2>
        <p className="text-sm text-slate-500">{patient.email} · {patient.phone || '—'} · {patient.blood_group || '—'}</p>
      </div>
      <div>
        <h3 className="mb-3 font-semibold text-slate-800">Medical history</h3>
        {records.length ? (
          <ul className="space-y-2">
            {records.map((r) => (
              <li key={r.id} className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
                <p className="font-medium text-slate-800">{r.diagnosis}</p>
                <p className="text-slate-500">{r.notes}</p>
                <p className="mt-1 text-xs text-slate-400">{dt(r.created_at)} · Dr. {r.doctor_name}</p>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-slate-500">No records yet.</p>}
      </div>
    </div>
  );
}
