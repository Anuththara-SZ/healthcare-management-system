import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../../api/axiosInstance';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Alert from '../../components/Alert';

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();

  const onSubmit = async (data) => {
    setServerError(''); setBusy(true);
    try {
      await api.post('/auth/register', data);
      nav('/login', { replace: true, state: { registered: true } });
    } catch (e) {
      setServerError(e.response?.data?.message || 'Registration failed.');
    } finally { setBusy(false); }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-brand-50 p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md space-y-4 rounded-2xl bg-white p-8 shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Create your patient account</h2>
          <p className="text-sm text-slate-500">Book appointments and manage your health records online.</p>
        </div>
        <Alert type="error">{serverError}</Alert>
        <Input label="Full name" error={errors.name?.message} {...register('name', { required: 'Name is required' })} />
        <Input label="Email address" type="email" error={errors.email?.message} {...register('email', { required: 'Email is required' })} />
        <Input label="Password" type="password" error={errors.password?.message}
          {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'At least 8 characters' } })} />
        <Button type="submit" disabled={busy} className="w-full">{busy ? 'Creating account…' : 'Create account'}</Button>
        <p className="text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-medium text-brand-700 hover:underline">Sign in</Link></p>
      </form>
    </div>
  );
}
