import { Link } from 'react-router-dom';
import ScrollRail from '../components/ScrollRail';

const RAIL_SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'modules', label: 'Modules' },
  { id: 'roles', label: 'Roles' },
  { id: 'cta', label: 'Sign in' },
];

const MODULES = [
  ['📅','Appointments','Book, reschedule and manage visits with doctors and departments.'],
  ['🗂️','Medical Records','Diagnoses, history and vitals available to authorized staff.'],
  ['💊','Prescriptions','Doctors prescribe, pharmacists dispense and track medicine stock.'],
  ['🧪','Laboratory','Test requests and results shared securely with care teams.'],
  ['🧾','Billing','Clear bills and payment status for patients and admins.'],
  ['🛡️','Audit & Security','Access logs and role permissions protect patient data.'],
];
const ROLES = [
  ['🧑','Patient','Book appointments, view records, prescriptions, lab reports and bills'],
  ['🩺','Doctor','Manage appointments, add diagnoses and write prescriptions'],
  ['💉','Nurse','Record vitals and update patient status'],
  ['💊','Pharmacist','Dispense prescriptions and manage medicine stock'],
  ['🧪','Lab Staff','Receive test requests and upload results'],
  ['⚙️','Administrator','Manage users, departments, billing, reports and audit logs'],
];

export default function Home() {
  return (
    <div className="bg-white">
      <ScrollRail sections={RAIL_SECTIONS} />
      <header className="sticky top-0 z-10 border-b border-brand-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-lg font-bold text-brand-700">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-white">+</span>MediCloud
          </div>
          <Link to="/login" className="rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">Sign in to portal</Link>
        </div>
      </header>

      <section id="hero" className="bg-gradient-to-b from-brand-50 to-white px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 sm:grid-cols-2">
          <div>
            <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">Cloud-Based Healthcare Management</span>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-800 sm:text-5xl">One secure platform for <span className="text-brand-600">every role</span> in care.</h1>
            <p className="mt-4 max-w-md text-slate-500">Patients, doctors, nurses, pharmacists, lab staff and administrators work together in one place, from any computer, tablet or phone.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/login" className="rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">Sign in to portal</Link>
              <a href="#modules" className="rounded-xl border border-brand-500 px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50">Explore features</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[['6','User roles'],['24/7','Cloud access'],['JWT','Secure sign-in'],['RBAC','Role-based access']].map(([v,l]) => (
              <div key={l} className="rounded-2xl border border-brand-100 bg-white p-6 text-center shadow-sm">
                <p className="text-3xl font-bold text-brand-600">{v}</p><p className="text-sm text-slate-500">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="modules" className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-slate-800">Everything your hospital needs</h2>
          <p className="mt-1 mb-8 text-slate-500">Core modules of the healthcare management system.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map(([icon,title,desc]) => (
              <div key={title} className="rounded-2xl border border-slate-200 p-5 transition hover:shadow-md hover:-translate-y-0.5">
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-xl">{icon}</div>
                <h3 className="font-semibold text-slate-800">{title}</h3>
                <p className="mt-1 text-sm text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="roles" className="bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-slate-800">Built for six roles</h2>
          <p className="mt-1 mb-8 text-slate-500">Each user sees only the tools they need.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ROLES.map(([icon,title,desc]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-xl">{icon}</div>
                <h3 className="font-semibold text-slate-800">{title}</h3>
                <p className="mt-1 text-sm text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-slate-800">Ready to get started?</h2>
        <p className="mt-2 text-slate-500">Sign in with your role and continue where you left off.</p>
        <Link to="/login" className="mt-6 inline-block rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600">Sign in to portal</Link>
      </section>
      <footer className="border-t border-slate-100 py-6 text-center text-sm text-slate-400">© 2026 MediCloud Healthcare Management System</footer>
    </div>
  );
}
