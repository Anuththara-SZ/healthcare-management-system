import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/axiosInstance';
import DataTable from '../../components/DataTable';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import ConfirmDialog from '../../components/ConfirmDialog';
import Loader from '../../components/Loader';

export default function Departments() {
  const [rows, setRows] = useState(null);
  const [open, setOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const { register, handleSubmit, reset } = useForm();
  const load = () => api.get('/admin/departments').then((r) => setRows(r.data.data));
  useEffect(() => { load(); }, []);

  const onSubmit = async (data) => { await api.post('/admin/departments', data); reset(); setOpen(false); load(); };
  const remove = async () => { await api.delete(`/admin/departments/${toDelete.id}`); setToDelete(null); load(); };

  if (!rows) return <Loader />;
  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Departments</h2>
        <Button onClick={() => setOpen(true)}>+ Add department</Button>
      </div>
      <DataTable rows={rows} columns={[
        { key: 'name', label: 'Name' }, { key: 'description', label: 'Description' },
        { key: 'actions', label: '', render: (d) => <button onClick={() => setToDelete(d)} className="text-red-600 hover:underline">Delete</button> },
      ]} />
      <Modal open={open} onClose={() => setOpen(false)} title="Add department">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Name" {...register('name', { required: true })} />
          <Input label="Description" {...register('description')} />
          <Button type="submit" className="w-full">Save</Button>
        </form>
      </Modal>
      <ConfirmDialog open={!!toDelete} message={`Delete ${toDelete?.name}?`} onConfirm={remove} onCancel={() => setToDelete(null)} />
    </div>
  );
}
