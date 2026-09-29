# API Documentation

Base URL: `/api`. All endpoints except `/health`, `/auth/register` and `/auth/login`
require an `Authorization: Bearer <token>` header. See docs/postman_collection.json
for ready-to-run requests, and backend/src/routes for the exact allowed-role list
per route.

## Auth
| Method | Path | Roles | Body |
| --- | --- | --- | --- |
| POST | /auth/register | Public | name, email, password, dob?, gender?, phone?, address?, blood_group? |
| POST | /auth/login | Public | email, password |
| GET | /auth/me | Any logged-in user | — |

## Users (admin)
| Method | Path | Body |
| --- | --- | --- |
| GET | /users | — |
| POST | /users | name, email, password, role, ...role-specific fields |
| PUT | /users/:id | name?, status? |
| DELETE | /users/:id | — |

## Patients
| Method | Path | Roles |
| --- | --- | --- |
| GET | /patients?search= | doctor, nurse, admin |
| GET | /patients/:id | doctor, nurse, admin, patient (own) |
| PUT | /patients/:id | doctor, nurse, admin, patient (own) |

## Doctors
GET /doctors?department_id=, GET /doctors/:id — any logged-in user.

## Appointments
| Method | Path | Roles | Body |
| --- | --- | --- | --- |
| POST | /appointments | patient, admin | doctor_id, date, time, reason? |
| GET | /appointments | patient, doctor, admin | — |
| PATCH | /appointments/:id/status | doctor, admin | status |

## Medical records & vitals
- POST /records — doctor — patient_id, diagnosis, notes?
- GET /records/patient/:id — doctor, patient
- POST /vitals — nurse — patient_id, temperature?, bp?, pulse?, weight?
- GET /vitals/patient/:id — nurse, doctor

## Prescriptions & pharmacy
- POST /prescriptions — doctor — patient_id, items: [{medicine_id, dosage, duration?, quantity?}]
- GET /prescriptions — doctor, pharmacist, patient, admin
- PATCH /prescriptions/:id/dispense — pharmacist
- GET /medicines — pharmacist, admin, doctor
- POST /medicines, PUT /medicines/:id — pharmacist, admin

## Laboratory
- GET /lab/tests — doctor, lab_staff, admin
- POST /lab/requests — doctor — patient_id, test_id
- GET /lab/requests?status= — doctor, lab_staff, patient, admin
- POST /lab/results — lab_staff — request_id, result_text, file_path?

## Billing
- POST /bills — admin — patient_id, items: [{description, amount}]
- GET /bills — admin, patient
- PATCH /bills/:id/pay — admin, patient — method?

## Admin
- GET /admin/reports, GET /admin/audit-logs?limit=
- GET/POST /admin/departments, PUT/DELETE /admin/departments/:id

## System
- GET /health — public, used by Docker/Kubernetes probes and the Jenkins smoke test
- GET /metrics — Prometheus scrape endpoint

## Response envelope
```json
{ "success": true, "message": "OK", "data": { } }
{ "success": false, "message": "Validation failed", "errors": [ { "field": "email", "message": "..." } ] }
```
