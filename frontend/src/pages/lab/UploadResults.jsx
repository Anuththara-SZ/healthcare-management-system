import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/axiosInstance';
import Select from '../../components/Select';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Alert from '../../components/Alert';

export default function UploadResults() {
  const { register, handleSubmit, reset } = useForm();
  const [pending, setPending] = useState([]);
  const [msg, setMsg] = useState(null);
  const load = () => api.get('/lab/requests?status=requested').then((r) => setPending(r.data.data));
  useEffect(() => { load(); }, []);

  const onSubmit = async (data) => {
    setMsg(null);
    try { await api.post('/lab/results', data); setMsg({ type: 'success', text: 'Result uploaded.' }); reset(); load(); }
    catch (e) { setMsg({ type: 'error', text: e.response?.data?.message || 'Upload failed.' }); }
  };

  return (
    <div className="max-w-md">
      <h2 className="mb-5 text-xl font-bold text-slate-800">Upload results</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        {msg && <Alert type={msg.type}>{msg.text}</Alert>}
        <Select label="Request" {...register('request_id', { required: true })}>
          <option value="">Select a pending request</option>
          {pending.map((p) => <option key={p.id} value={p.id}>{p.patient_name} — {p.test_name}</option>)}
        </Select>
        <Input label="Result" {...register('result_text', { required: true })} />
        <Input label="File path / reference (optional)" {...register('file_path')} />
        <Button type="submit" className="w-full">Upload result</Button>
      </form>
    </div>
  );
}
