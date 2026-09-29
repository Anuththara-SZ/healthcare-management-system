import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Alert from '../../components/Alert';

const HOME = { patient: '/patient', doctor: '/doctor', nurse: '/nurse', pharmacist: '/pharmacist', lab_staff: '/lab', admin: '/admin' };

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const loc = useLocation();

  const onSubmit = async (data) => {
    setServerError(''); setBusy(true);
    try {
      const user = await login(data.email, data.password);
      nav(loc.state?.from || HOME[user.role] || '/', { replace: true });
    } catch (e) {
      setServerError(e.response?.data?.message || 'Unable to sign in. Please try again.');
    } finally { setBusy(false); }
  };

  return (
    <div className="grid min-h-screen sm:grid-cols-2">
      <div className="hidden flex-col justify-center bg-gradient-to-br from-brand-300 to-brand-600 p-12 text-white sm:flex">
        <h2 className="mb-3 text-3xl font-bold">Welcome back to MediCloud</h2>
        <p className="max-w-sm text-white/90">Sign in to access appointments, records, prescriptions and reports.</p>
        <ul className="mt-8 space-y-3 text-sm">
          {['Encrypted, role-based access', 'Works on desktop, tablet and mobile', 'Every record access is audited'].map((t) => (
            <li key={t} className="flex items-center gap-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-white/25 text-xs">✓</span>{t}</li>
          ))}
        </ul>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Sign in</h2>
            <p className="text-sm text-slate-500">Enter your credentials to continue.</p>
          </div>
          <Alert type="error">{serverError}</Alert>
          <Input label="Email address" type="email" placeholder="you@hospital.com"
            error={errors.email?.message}
            {...register('email', { required: 'Email is required' })} />
          <Input label="Password" type="password" placeholder="Enter your password"
            error={errors.password?.message}
            {...register('password', { required: 'Password is required' })} />
          <Button type="submit" disabled={busy} className="w-full">{busy ? 'Signing in…' : 'Sign in'}</Button>
          <p className="text-center text-sm text-slate-500">
            New patient? <Link to="/register" className="font-medium text-brand-700 hover:underline">Create an account</Link>
          </p>
          <p className="text-center text-xs text-slate-400">
            Demo accounts (password Password@123): admin@hms.local · doctor@hms.local · nurse@hms.local · pharmacist@hms.local · lab@hms.local · patient@hms.local
          </p>
        </form>
      </div>
    </div>
  );
}
