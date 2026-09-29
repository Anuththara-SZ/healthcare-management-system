import { Link } from 'react-router-dom';
import Card from '../../components/Card';

export default function NurseDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Card icon="💉" title="Record vitals" value="→" />
        <Card icon="🧑‍⚕️" title="Patient status" value="→" />
      </div>
      <div className="flex gap-3">
        <Link to="/nurse/vitals" className="rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">Record vitals</Link>
        <Link to="/nurse/patients" className="rounded-xl border border-brand-500 px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50">Patient status</Link>
      </div>
    </div>
  );
}
