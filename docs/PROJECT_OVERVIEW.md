# Project overview

Admin portal for managing doctors and their patients, with a dashboard.

## Agreed assumptions
- Patient fields: name, age, gender, phone, email (optional), condition, diagnosis (optional), admission date, doctor.
- Condition is one of: Stable, Under Treatment, Critical, Recovered.
- One `admin` role, created by a seed script. No public signup.
- A patient belongs to exactly one doctor.
- Removing a patient from a doctor's list deletes the patient permanently, after confirmation.
- Date filters use created date for doctors and admission date for patients.
- Other filters: specialization and hospital (doctors), doctor and gender (patients).
- Editing and deleting doctors is out of scope.
