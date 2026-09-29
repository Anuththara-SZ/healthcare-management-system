import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/axiosInstance';
import Select from '../../components/Select';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Alert from '../../components/Alert';

export default function BookAppointment() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [doctors, setDoctors] = useState([]);
  const [msg, setMsg] = useState(null);

  useEffect(() => { api.get('/doctors').then((r) => setDoctors(r.data.data)); }, []);

  const onSubmit = async (data) => {
    setMsg(null);
    try {
      await api.post('/appointments', data);
      setMsg({ type: 'success', text: 'Appointment booked. Status: pending confirmation.' });
    } catch (e) { setMsg({ type: 'error', text: e.response?.data?.message || 'Booking failed.' }); }
  };

  return (
    <div className="max-w-lg">
      <h2 className="mb-1 text-xl font-bold text-slate-800">Book an appointment</h2>
      <p className="mb-5 text-sm text-slate-500">Choose a doctor and a convenient time.</p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        {msg && <Alert type={msg.type}>{msg.text}</Alert>}
        <Select label="Doctor" error={errors.doctor_id?.message} {...register('doctor_id', { required: 'Select a doctor' })}>
          <option value="">Select a doctor</option>
          {doctors.map((d) => <option key={d.id} value={d.id}>{d.name} — {d.specialization || d.department}</option>)}
        </Select>
        <Input label="Date" type="date" error={errors.date?.message} {...register('date', { required: 'Date is required' })} />
        <Input label="Time" type="time" error={errors.time?.message} {...register('time', { required: 'Time is required' })} />
        <Input label="Reason (optional)" {...register('reason')} />
        <Button type="submit" className="w-full">Book appointment</Button>
      </form>
    </div>
  );
}
