"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Pagination } from "@/components/shared/pagination";
import { StateMessage } from "@/components/shared/state-message";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AddPatientDialog } from "@/features/patients/add-patient-dialog";
import { usePatients } from "@/features/patients/api";
import { DeletePatientButton } from "@/features/patients/delete-patient-button";
import { PatientTable } from "@/features/patients/patient-table";
import { useListParams } from "@/hooks/use-list-params";
import { useDoctor, type Doctor } from "./api";

function DoctorPatients({ doctor }: { doctor: Doctor }) {
  const { params, setParams } = useListParams();
  const page = params.get("page") ?? "1";
  const query = new URLSearchParams({ doctorId: doctor._id, page });
  const { data, error, isPlaceholderData, refetch } = usePatients(query.toString());

  // Deleting the only patient on the last page would leave an empty page behind.
  const pastLastPage = !!data && !isPlaceholderData && data.totalPages > 0 && data.page > data.totalPages;
  useEffect(() => {
    if (pastLastPage) setParams({ page: String(data.totalPages) });
  }, [pastLastPage, data, setParams]);

  if (error) {
    return (
      <StateMessage title="Could not load patients" description={error.message} actionLabel="Try again" onAction={() => refetch()} />
    );
  }
  if (!data) return <Skeleton className="h-48 w-full" aria-label="Loading patients" />;
  if (data.total === 0) {
    return <StateMessage title="No patients yet" description="Use “Add patient” to add the first one." />;
  }

  return (
    <div className={isPlaceholderData ? "opacity-60" : undefined} aria-busy={isPlaceholderData}>
      <PatientTable patients={data.items} renderActions={(patient) => <DeletePatientButton patient={patient} />} />
      <Pagination page={data.page} totalPages={data.totalPages} total={data.total} onPageChange={(next) => setParams({ page: String(next) })} />
    </div>
  );
}

export function DoctorDetail({ id }: { id: string }) {
  const { data: doctor, error } = useDoctor(id);

  const back = (
    <Link href="/doctors" className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeft className="size-4" aria-hidden /> All doctors
    </Link>
  );

  if (!doctor) {
    return (
      <>
        {back}
        {error ? (
          <StateMessage title="Could not open this doctor" description={error.message} />
        ) : (
          <Skeleton className="h-40 w-full" aria-label="Loading doctor" />
        )}
      </>
    );
  }

  const details = [
    ["Hospital", doctor.hospital],
    ["Email", doctor.email],
    ["Phone", doctor.phone],
    ["Patients", doctor.patientCount],
  ];

  return (
    <>
      {back}
      <PageHeader title={doctor.name} description={doctor.specialization} />
      <Card className="mb-8">
        <CardContent>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="mt-0.5 font-medium break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">Patients</h2>
        <AddPatientDialog doctorId={doctor._id} doctorName={doctor.name} />
      </div>
      <DoctorPatients doctor={doctor} />
    </>
  );
}
