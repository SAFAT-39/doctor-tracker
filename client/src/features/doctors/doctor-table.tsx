import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import type { Doctor } from "./api";

// A table on wide screens and cards on phones and tablets, from the same data.
export function DoctorTable({ doctors }: { doctors: Doctor[] }) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-xl border bg-background xl:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Doctor</TableHead>
              <TableHead>Specialization</TableHead>
              <TableHead>Hospital</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead className="text-right">Patients</TableHead>
              <TableHead className="pr-4 text-right">Added</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {doctors.map((doctor) => (
              <TableRow key={doctor._id}>
                <TableCell className="py-3 pl-4">
                  <Link href={`/doctors/${doctor._id}`} className="font-medium hover:text-primary hover:underline">
                    {doctor.name}
                  </Link>
                  <p className="text-muted-foreground">{doctor.email}</p>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{doctor.specialization}</Badge>
                </TableCell>
                <TableCell className="whitespace-normal">{doctor.hospital}</TableCell>
                <TableCell>{doctor.phone}</TableCell>
                <TableCell className="text-right tabular-nums">{doctor.patientCount}</TableCell>
                <TableCell className="pr-4 text-right">{formatDate(doctor.createdAt)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className="grid gap-3 md:grid-cols-2 xl:hidden">
        {doctors.map((doctor) => (
          <li key={doctor._id} className="rounded-xl border bg-background p-4 text-sm">
            <div className="flex items-start justify-between gap-3">
              <Link href={`/doctors/${doctor._id}`} className="font-medium text-primary underline-offset-4 hover:underline">
                {doctor.name}
              </Link>
              <Badge variant="secondary">{doctor.specialization}</Badge>
            </div>
            <p className="mt-1 text-muted-foreground">{doctor.hospital}</p>
            <p className="mt-2 break-all">{doctor.email}</p>
            <p>{doctor.phone}</p>
            <p className="mt-2 text-muted-foreground">
              {doctor.patientCount} {doctor.patientCount === 1 ? "patient" : "patients"} · Added {formatDate(doctor.createdAt)}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
