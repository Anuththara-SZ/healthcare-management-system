import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import api from '../../api/axiosInstance';
import Select from '../../components/Select';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import Loader from '../../components/Loader';
import { money } from '../../utils/format';

export default function AdminBilling() {
  const [rows, setRows] = useState(null);
  const [patients, setPatients] = useState([]);
  const [open, setOpen] = useState(false);
  const { register, control, handleSubmit, reset } = useForm({ defaultValues: { items: [{ description: '', amount: '' }] } });
  const { fields, append, remove } = useFieldArray({ control, name: 'items' });
  const load = () => api.get('/bills').then((r) => setRows(r.data.data));
  useEffect(() => { load(); api.get('/patients').then((r) => setPatients(r.data.data)); }, []);

  const onSubmit = async (data) => { await api.post('/bills', data); reset(); setOpen(false); load(); };

  if (!rows) return <Loader />;
  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Billing</h2>
        <Button onClick={() => setOpen(true)}>+ Create bill</Button>
      </div>
      <div className="space-y-4">
        {rows.map((b) => (
          <div key={b.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-2 flex items-center justify-between">
              <p className="font-semibold text-slate-800">#{b.id} — {b.patient_name} — {money(b.total)}</p>
              <StatusBadge status={b.status} />
            </div>
            <ul className="space-y-1 text-sm text-slate-600">{b.items.map((it, i) => <li key={i} className="flex justify-between"><span>{it.description}</span><span>{money(it.amount)}</span></li>)}</ul>
          </div>
        ))}
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Create bill">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Select label="Patient" {...register('patient_id', { required: true })}>
            <option value="">Select a patient</option>
            {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </Select>
          {fields.map((f, i) => (
            <div key={f.id} className="grid grid-cols-12 gap-2">
              <Input className="col-span-8" placeholder="Description" {...register(`items.${i}.description`, { required: true })} />
              <Input className="col-span-3" type="number" step="0.01" placeholder="Amount" {...register(`items.${i}.amount`, { required: true })} />
              <button type="button" onClick={() => remove(i)} className="col-span-1 text-slate-400 hover:text-red-500">✕</button>
            </div>
          ))}
          <button type="button" onClick={() => append({ description: '', amount: '' })} className="text-sm font-medium text-brand-600 hover:underline">+ Add item</button>
          <Button type="submit" className="w-full">Create bill</Button>
        </form>
      </Modal>
    </div>
  );
}
