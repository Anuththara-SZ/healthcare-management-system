import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/axiosInstance';
import DataTable from '../../components/DataTable';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Loader from '../../components/Loader';
import { money } from '../../utils/format';

export default function MedicineStock() {
  const [rows, setRows] = useState(null);
  const [open, setOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const load = () => api.get('/medicines').then((r) => setRows(r.data.data));
  useEffect(() => { load(); }, []);

  const onSubmit = async (data) => { await api.post('/medicines', data); reset(); setOpen(false); load(); };

  if (!rows) return <Loader />;
  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Medicine stock</h2>
        <Button onClick={() => setOpen(true)}>+ Add medicine</Button>
      </div>
      <DataTable rows={rows} columns={[
        { key: 'name', label: 'Name' }, { key: 'unit_price', label: 'Price', render: (r) => money(r.unit_price) },
        { key: 'stock_qty', label: 'Stock', render: (r) => <span className={r.stock_qty < 20 ? 'font-semibold text-red-600' : ''}>{r.stock_qty}</span> },
        { key: 'expiry_date', label: 'Expiry' },
      ]} />
      <Modal open={open} onClose={() => setOpen(false)} title="Add medicine">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Name" {...register('name', { required: true })} />
          <Input label="Unit price" type="number" step="0.01" {...register('unit_price', { required: true })} />
          <Input label="Stock quantity" type="number" {...register('stock_qty', { required: true })} />
          <Input label="Expiry date" type="date" {...register('expiry_date')} />
          <Button type="submit" className="w-full">Save</Button>
        </form>
      </Modal>
    </div>
  );
}
