import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '../layouts/DashboardLayout';

import Home from '../pages/Home';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Unauthorized from '../pages/auth/Unauthorized';
import NotFound from '../pages/NotFound';

import PatientDashboard from '../pages/patient/Dashboard';
import BookAppointment from '../pages/patient/BookAppointment';
import MyAppointments from '../pages/patient/MyAppointments';
import MyRecords from '../pages/patient/MyRecords';
import MyPrescriptions from '../pages/patient/MyPrescriptions';
import MyLabReports from '../pages/patient/MyLabReports';
import MyBills from '../pages/patient/MyBills';

import DoctorDashboard from '../pages/doctor/Dashboard';
import DoctorAppointments from '../pages/doctor/Appointments';
import PatientList from '../pages/doctor/PatientList';
import PatientDetails from '../pages/doctor/PatientDetails';
import WritePrescription from '../pages/doctor/WritePrescription';
import RequestLabTest from '../pages/doctor/RequestLabTest';

import NurseDashboard from '../pages/nurse/Dashboard';
import RecordVitals from '../pages/nurse/RecordVitals';
import PatientStatus from '../pages/nurse/PatientStatus';

import PharmacistDashboard from '../pages/pharmacist/Dashboard';
import PharmacistPrescriptions from '../pages/pharmacist/Prescriptions';
import MedicineStock from '../pages/pharmacist/MedicineStock';

import LabDashboard from '../pages/lab/Dashboard';
import TestRequests from '../pages/lab/TestRequests';
import UploadResults from '../pages/lab/UploadResults';

import AdminDashboard from '../pages/admin/Dashboard';
import ManageUsers from '../pages/admin/ManageUsers';
import Departments from '../pages/admin/Departments';
import AdminBilling from '../pages/admin/Billing';
import Reports from '../pages/admin/Reports';
import AuditLogs from '../pages/admin/AuditLogs';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route element={<ProtectedRoute roles={['patient']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/patient" element={<PatientDashboard />} />
          <Route path="/patient/book" element={<BookAppointment />} />
          <Route path="/patient/appointments" element={<MyAppointments />} />
          <Route path="/patient/records" element={<MyRecords />} />
          <Route path="/patient/prescriptions" element={<MyPrescriptions />} />
          <Route path="/patient/lab-reports" element={<MyLabReports />} />
          <Route path="/patient/bills" element={<MyBills />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['doctor']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/doctor" element={<DoctorDashboard />} />
          <Route path="/doctor/appointments" element={<DoctorAppointments />} />
          <Route path="/doctor/patients" element={<PatientList />} />
          <Route path="/doctor/patients/:id" element={<PatientDetails />} />
          <Route path="/doctor/prescriptions/new" element={<WritePrescription />} />
          <Route path="/doctor/lab-request" element={<RequestLabTest />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['nurse']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/nurse" element={<NurseDashboard />} />
          <Route path="/nurse/vitals" element={<RecordVitals />} />
          <Route path="/nurse/patients" element={<PatientStatus />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['pharmacist']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/pharmacist" element={<PharmacistDashboard />} />
          <Route path="/pharmacist/prescriptions" element={<PharmacistPrescriptions />} />
          <Route path="/pharmacist/medicines" element={<MedicineStock />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['lab_staff']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/lab" element={<LabDashboard />} />
          <Route path="/lab/requests" element={<TestRequests />} />
          <Route path="/lab/upload" element={<UploadResults />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['admin']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/departments" element={<Departments />} />
          <Route path="/admin/billing" element={<AdminBilling />} />
          <Route path="/admin/reports" element={<Reports />} />
          <Route path="/admin/audit-logs" element={<AuditLogs />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
