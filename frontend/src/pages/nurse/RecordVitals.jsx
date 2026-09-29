import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/axiosInstance';
import Select from '../../components/Select';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Alert from '../../components/Alert';

export default function RecordVitals() {
  const { register, handleSubmit, reset } = useForm();
  const [patients, setPatients] = useState([]);
  const [msg, setMsg] = useState(null);
  useEffect(() => { api.get('/patients').then((r) => setPatients(r.data.data)); }, []);

  const onSubmit = async (data) => {
    setMsg(null);
    try { await api.post('/vitals', data); setMsg({ type: 'success', text: 'Vitals recorded.' }); reset(); }
    catch (e) { setMsg({ type: 'error', text: e.response?.data?.message || 'Could not save vitals.' }); }
  };

  return (
    <div className="max-w-md">
      <h2 className="mb-5 text-xl font-bold text-slate-800">Record vitals</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        {msg && <Alert type={msg.type}>{msg.text}</Alert>}
        <Select label="Patient" {...register('patient_id', { required: true })}>
          <option value="">Select a patient</option>
          {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </Select>
        <Input label="Temperature (°C)" type="number" step="0.1" {...register('temperature')} />
        <Input label="Blood pressure (e.g. 120/80)" {...register('bp')} />
        <Input label="Pulse (bpm)" type="number" {...register('pulse')} />
        <Input label="Weight (kg)" type="number" step="0.1" {...register('weight')} />
        <Button type="submit" className="w-full">Save vitals</Button>
      </form>
    </div>
  );
}
