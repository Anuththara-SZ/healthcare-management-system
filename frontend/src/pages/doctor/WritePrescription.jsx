import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import api from '../../api/axiosInstance';
import Select from '../../components/Select';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Alert from '../../components/Alert';

export default function WritePrescription() {
  const { register, control, handleSubmit, reset } = useForm({ defaultValues: { items: [{ medicine_id: '', dosage: '', duration: '', quantity: 1 }] } });
  const { fields, append, remove } = useFieldArray({ control, name: 'items' });
  const [patients, setPatients] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api.get('/patients').then((r) => setPatients(r.data.data));
    api.get('/medicines').then((r) => setMedicines(r.data.data));
  }, []);

  const onSubmit = async (data) => {
    setMsg(null);
    try {
      await api.post('/prescriptions', { patient_id: data.patient_id, items: data.items });
      setMsg({ type: 'success', text: 'Prescription saved.' });
      reset();
    } catch (e) { setMsg({ type: 'error', text: e.response?.data?.message || 'Could not save prescription.' }); }
  };

  return (
    <div className="max-w-xl">
      <h2 className="mb-5 text-xl font-bold text-slate-800">Write a prescription</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        {msg && <Alert type={msg.type}>{msg.text}</Alert>}
        <Select label="Patient" {...register('patient_id', { required: true })}>
          <option value="">Select a patient</option>
          {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </Select>
        <div className="space-y-3">
          {fields.map((f, i) => (
            <div key={f.id} className="grid grid-cols-12 gap-2 rounded-xl border border-slate-100 p-3">
              <Select className="col-span-4" {...register(`items.${i}.medicine_id`, { required: true })}>
                <option value="">Medicine</option>
                {medicines.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </Select>
              <Input className="col-span-3" placeholder="Dosage" {...register(`items.${i}.dosage`, { required: true })} />
              <Input className="col-span-2" placeholder="Duration" {...register(`items.${i}.duration`)} />
              <Input className="col-span-2" type="number" min="1" placeholder="Qty" {...register(`items.${i}.quantity`)} />
              <button type="button" onClick={() => remove(i)} className="col-span-1 text-slate-400 hover:text-red-500">✕</button>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => append({ medicine_id: '', dosage: '', duration: '', quantity: 1 })} className="text-sm font-medium text-brand-600 hover:underline">+ Add medicine</button>
        <Button type="submit" className="w-full">Save prescription</Button>
      </form>
    </div>
  );
}
