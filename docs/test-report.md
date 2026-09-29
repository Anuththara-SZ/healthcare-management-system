# Test Report

## Automated tests (backend/tests)
Run with `npm test` inside `backend/`.

| Suite | Covers | Result |
| --- | --- | --- |
| tests/unit/helpers.test.js | httpError, pick utility functions | Pass |
| tests/unit/authService.test.js | login: unknown email, wrong password, success, inactive account | Pass |
| tests/integration/health.test.js | GET /api/health, 404 handler | Pass |
| tests/integration/auth.test.js | Login validation, invalid credentials, missing-token 401 | Pass |

11/11 tests passing as of the last run in this environment (`NODE_ENV=test npx jest --runInBand`).
These use a mocked database module so they run without a live MySQL instance; add
Testcontainers or a docker-compose MySQL service for full integration coverage.

## Manual end-to-end scenarios (Phase 5.2) — to run against a live environment
- [ ] Patient registers, logs in and books an appointment.
- [ ] Doctor sees the appointment, confirms it, adds a diagnosis, writes a prescription, requests a lab test.
- [ ] Nurse records vitals for the same patient.
- [ ] Pharmacist dispenses the prescription; medicine stock decreases.
- [ ] Lab staff uploads the result; patient and doctor can view it.
- [ ] Admin creates a bill; patient pays it; admin views reports and audit logs.
- [ ] A patient tries to open a doctor-only page/API and is blocked with 403/401.

## Known limitations / bugs to track
- No automated frontend tests yet (React Testing Library suggested in Phase 5.1).
- No Cypress end-to-end suite yet; the scenarios above are manual for now.
