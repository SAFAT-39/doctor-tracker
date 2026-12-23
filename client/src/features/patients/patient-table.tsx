import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import type { Patient } from "./api";

const conditionColors: Record<Patient["condition"], string> = {
  Stable: "bg-emerald-100 text-emerald-800",
  "Under Treatment": "bg-amber-100 text-amber-800",
  Critical: "bg-red-100 text-red-800",
  Recovered: "bg-sky-100 text-sky-800",
};

interface PatientTableProps {
  patients: Patient[];
  showDoctor?: boolean;
  renderActions: (patient: Patient) => React.ReactNode;
}

function ConditionBadge({ condition }: { condition: Patient["condition"] }) {
  return <Badge className={conditionColors[condition]}>{condition}</Badge>;
}

function DoctorLink({ doctor }: { doctor: Patient["doctorId"] }) {
  if (!doctor) return <>—</>;
  return (
    <Link href={`/doctors/${doctor._id}`} className="hover:text-primary hover:underline">
      {doctor.name}
    </Link>
  );
}

export function PatientTable({ patients, showDoctor, renderActions }: PatientTableProps) {
  return (
    <>
      {/* The table's columns only fit on wide screens, so smaller ones get cards. */}
      <div className="hidden overflow-hidden rounded-xl border bg-background xl:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Patient</TableHead>
              <TableHead>Phone</TableHead>
              {showDoctor && <TableHead>Doctor</TableHead>}
              <TableHead>Condition</TableHead>
              <TableHead>Diagnosis</TableHead>
              <TableHead>Admitted</TableHead>
              <TableHead className="pr-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient._id}>
                <TableCell className="py-3 pl-4">
                  <p className="font-medium">{patient.name}</p>
                  <p className="text-muted-foreground">
                    {patient.age} yrs · {patient.gender}
                  </p>
                </TableCell>
                <TableCell>{patient.phone}</TableCell>
                {showDoctor && (
                  <TableCell>
                    <DoctorLink doctor={patient.doctorId} />
                  </TableCell>
                )}
                <TableCell>
                  <ConditionBadge condition={patient.condition} />
                </TableCell>
                <TableCell className="whitespace-normal">{patient.diagnosis || "—"}</TableCell>
                <TableCell>{formatDate(patient.admissionDate)}</TableCell>
                <TableCell className="pr-4 text-right">{renderActions(patient)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className="grid gap-3 md:grid-cols-2 xl:hidden">
        {patients.map((patient) => (
          <li key={patient._id} className="flex flex-col rounded-xl border bg-background p-4 text-sm">
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium">{patient.name}</p>
              <ConditionBadge condition={patient.condition} />
            </div>
            <p className="mt-1 text-muted-foreground">
              {patient.age} yrs · {patient.gender} · {patient.diagnosis || "No diagnosis"}
            </p>
            {showDoctor && (
              <p className="mt-2">
                <span className="text-muted-foreground">Doctor: </span>
                <DoctorLink doctor={patient.doctorId} />
              </p>
            )}
            <div className="mt-auto flex items-end justify-between gap-3 pt-2">
              <div>
                <p>{patient.phone}</p>
                <p className="text-muted-foreground">Admitted {formatDate(patient.admissionDate)}</p>
              </div>
              {renderActions(patient)}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
