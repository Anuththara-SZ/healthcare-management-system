import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/axiosInstance';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Select from '../../components/Select';
import ConfirmDialog from '../../components/ConfirmDialog';
import Loader from '../../components/Loader';

const ROLES = ['patient','doctor','nurse','pharmacist','lab_staff','admin'];

export default function ManageUsers() {
  const [rows, setRows] = useState(null);
  const [open, setOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const { register, handleSubmit, reset } = useForm();
  const load = () => api.get('/users').then((r) => setRows(r.data.data));
  useEffect(() => { load(); }, []);

  const onSubmit = async (data) => { await api.post('/users', data); reset(); setOpen(false); load(); };
  const toggleStatus = async (u) => { await api.put(`/users/${u.id}`, { status: u.status === 'active' ? 'inactive' : 'active' }); load(); };
  const remove = async () => { await api.delete(`/users/${toDelete.id}`); setToDelete(null); load(); };

  if (!rows) return <Loader />;
  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Manage users</h2>
        <Button onClick={() => setOpen(true)}>+ Add user</Button>
      </div>
      <DataTable rows={rows} columns={[
        { key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'role', label: 'Role' },
        { key: 'status', label: 'Status', render: (u) => <StatusBadge status={u.status} /> },
        { key: 'actions', label: '', render: (u) => (
          <div className="flex gap-3 text-sm">
            <button onClick={() => toggleStatus(u)} className="text-brand-600 hover:underline">{u.status === 'active' ? 'Deactivate' : 'Activate'}</button>
            <button onClick={() => setToDelete(u)} className="text-red-600 hover:underline">Delete</button>
          </div>
        ) },
      ]} />
      <Modal open={open} onClose={() => setOpen(false)} title="Add user">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Full name" {...register('name', { required: true })} />
          <Input label="Email" type="email" {...register('email', { required: true })} />
          <Input label="Password" type="password" {...register('password', { required: true })} />
          <Select label="Role" {...register('role', { required: true })}>{ROLES.map((r) => <option key={r} value={r}>{r}</option>)}</Select>
          <Button type="submit" className="w-full">Create user</Button>
        </form>
      </Modal>
      <ConfirmDialog open={!!toDelete} message={`Delete ${toDelete?.name}? This cannot be undone.`} onConfirm={remove} onCancel={() => setToDelete(null)} />
    </div>
  );
}
