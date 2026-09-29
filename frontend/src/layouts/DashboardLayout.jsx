import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MENUS = {
  patient: [['Dashboard','/patient'],['Book Appointment','/patient/book'],['My Appointments','/patient/appointments'],
    ['My Records','/patient/records'],['My Prescriptions','/patient/prescriptions'],['My Lab Reports','/patient/lab-reports'],['My Bills','/patient/bills']],
  doctor: [['Dashboard','/doctor'],['Appointments','/doctor/appointments'],['Patient List','/doctor/patients'],
    ['Write Prescription','/doctor/prescriptions/new'],['Request Lab Test','/doctor/lab-request']],
  nurse: [['Dashboard','/nurse'],['Record Vitals','/nurse/vitals'],['Patient Status','/nurse/patients']],
  pharmacist: [['Dashboard','/pharmacist'],['Prescriptions','/pharmacist/prescriptions'],['Medicine Stock','/pharmacist/medicines']],
  lab_staff: [['Dashboard','/lab'],['Test Requests','/lab/requests'],['Upload Results','/lab/upload']],
  admin: [['Dashboard','/admin'],['Manage Users','/admin/users'],['Departments','/admin/departments'],
    ['Billing','/admin/billing'],['Reports','/admin/reports'],['Audit Logs','/admin/audit-logs']],
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const menu = MENUS[user?.role] || [];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white p-5 sm:flex">
        <div className="mb-8 flex items-center gap-2 text-lg font-bold text-brand-700">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-white">+</span>MediCloud
        </div>
        <nav className="flex flex-1 flex-col gap-1">
          {menu.map(([label, to]) => (
            <NavLink key={to} to={to} end
              className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <button onClick={() => { logout(); nav('/login'); }} className="mt-4 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100">
          Sign out
        </button>
      </aside>
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 sm:hidden">
          <span className="font-bold text-brand-700">MediCloud</span>
          <button onClick={() => { logout(); nav('/login'); }} className="text-sm text-slate-500">Sign out</button>
        </header>
        <header className="hidden items-center justify-between border-b border-slate-200 bg-white px-8 py-4 sm:flex">
          <h1 className="text-lg font-semibold text-slate-800 capitalize">{user?.role?.replace('_',' ')} Dashboard</h1>
          <span className="text-sm text-slate-500">{user?.name} · {user?.email}</span>
        </header>
        <main className="p-6 sm:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
