# Software Requirements Specification — MediCloud Healthcare Management System

## 1. Purpose
A cloud-based healthcare management system that lets patients, doctors, nurses,
pharmacists, lab staff and administrators manage appointments, medical records,
prescriptions, laboratory tests and billing from one platform.

## 2. Scope
In scope for version 1: authentication and role-based access, appointments,
medical records, vitals, prescriptions and pharmacy stock, laboratory requests
and results, billing and payments, admin reports and audit logs.

Out of scope for version 1 (see docs/user-manual.md § Future Improvements):
notifications, online payment gateway integration, telemedicine, a native
mobile app, centralized logging, multi-region deployment.

## 3. User Roles and Functional Requirements

| Role | Can do |
| --- | --- |
| Patient | Register, log in, book/cancel appointments, view own records, prescriptions, lab reports and bills, pay bills |
| Doctor | View assigned appointments, confirm/complete them, write diagnoses, prescribe medicine, request lab tests, view patient history |
| Nurse | Record vitals, view patient status |
| Pharmacist | View prescriptions, dispense them, manage medicine stock |
| Lab Staff | View test requests, upload results |
| Administrator | Manage users, departments, billing, view reports and audit logs |

## 4. Non-Functional Requirements
- **Security:** JWT authentication, bcrypt password hashing, role-based access control, parameterized SQL queries, rate limiting on login, audit logging of patient-data access.
- **Privacy:** Minimum-necessary access per role; every access to patient data is logged (in the spirit of HIPAA's audit-trail principle).
- **Availability:** 2+ replicas of backend and frontend behind a load balancer; self-healing via Kubernetes.
- **Scalability:** Horizontal Pod Autoscaler on CPU; RDS can be scaled vertically or read-replicated.
- **Performance:** p95 API latency target under 2 seconds under normal load (see monitoring/prometheus/alert.rules.yml).
- **Backup:** Automated RDS backups with a 7-day retention; manual snapshot before major releases.

## 5. Main User Stories
- As a patient, I can book an appointment with a doctor.
- As a doctor, I can write a prescription for a patient I have seen.
- As a pharmacist, I can dispense a prescription and see stock decrease automatically.
- As a lab technician, I can upload a result for a requested test.
- As an admin, I can see a dashboard of users, appointments, revenue and low-stock medicines.

## 6. API Style
REST over HTTPS, JSON payloads, JWT bearer authentication. See docs/api-documentation.md
and docs/postman_collection.json for the full endpoint list.
