import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/axiosInstance';
import Select from '../../components/Select';
import Button from '../../components/Button';
import Alert from '../../components/Alert';

export default function RequestLabTest() {
  const { register, handleSubmit, reset } = useForm();
  const [patients, setPatients] = useState([]);
  const [tests, setTests] = useState([]);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api.get('/patients').then((r) => setPatients(r.data.data));
    api.get('/lab/tests').then((r) => setTests(r.data.data));
  }, []);

  const onSubmit = async (data) => {
    setMsg(null);
    try { await api.post('/lab/requests', data); setMsg({ type: 'success', text: 'Lab test requested.' }); reset(); }
    catch (e) { setMsg({ type: 'error', text: e.response?.data?.message || 'Request failed.' }); }
  };

  return (
    <div className="max-w-md">
      <h2 className="mb-5 text-xl font-bold text-slate-800">Request a lab test</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        {msg && <Alert type={msg.type}>{msg.text}</Alert>}
        <Select label="Patient" {...register('patient_id', { required: true })}>
          <option value="">Select a patient</option>
          {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </Select>
        <Select label="Test" {...register('test_id', { required: true })}>
          <option value="">Select a test</option>
          {tests.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </Select>
        <Button type="submit" className="w-full">Request test</Button>
      </form>
    </div>
  );
}
