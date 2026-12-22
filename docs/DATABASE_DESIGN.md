# Database design

- `users`: email (unique), passwordHash, role.
- `doctors`: name, specialization, hospital, phone, email (unique), searchTokens, timestamps.
- `patients`: name, age, gender, phone, email, condition, diagnosis, admissionDate,
  doctorId, searchTokens, timestamps.

Patients reference a doctor instead of being embedded: the list grows without limit and
patients are searched on their own.

## Indexes
| Collection | Index | Serves |
|---|---|---|
| doctors | `createdAt, _id` | default list, date filter |
| doctors | `specialization, createdAt, _id` | specialization filter |
| doctors | `hospital, createdAt, _id` | hospital filter |
| doctors | `searchTokens` | search |
| patients | `admissionDate, _id` | default list, date filter |
| patients | `doctorId, admissionDate, _id` | a doctor's patients, patient counts |
| patients | `condition, admissionDate, _id` | condition filter |
| patients | `searchTokens` | search |

`_id` is the tie-breaker in the sort, so pages stay stable when dates are equal.

Checked with `explain()` on seed data (24 doctors, 320 patients): the unfiltered doctor
list and the specialization, doctor and condition filters examined 10 documents for a
10-row page with no sort stage. Search uses the token index, then sorts in memory.
The gender filter has no index of its own because it has very few distinct values.
