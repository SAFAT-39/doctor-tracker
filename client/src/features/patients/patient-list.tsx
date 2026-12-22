"use client";

import { DateFilter, SelectFilter } from "@/components/shared/filter-fields";
import { Pagination } from "@/components/shared/pagination";
import { SearchInput } from "@/components/shared/search-input";
import { StateMessage } from "@/components/shared/state-message";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDoctorOptions } from "@/features/doctors/api";
import { useListParams } from "@/hooks/use-list-params";
import { usePastLastPage } from "@/hooks/use-past-last-page";
import { CONDITIONS, GENDERS, usePatients } from "./api";
import { PatientActions } from "./patient-actions";
import { PatientTable } from "./patient-table";

const FILTERS = ["search", "condition", "gender", "doctorId", "from", "to"];

export function PatientList() {
  const { params, setParams, clearParams } = useListParams();
  const { data, error, isPlaceholderData, refetch } = usePatients(params.toString());
  const { data: options } = useDoctorOptions();
  usePastLastPage(data, isPlaceholderData, setParams);

  const value = (key: string) => params.get(key) ?? "";
  const filtered = FILTERS.some((key) => params.has(key));

  function renderResults() {
    if (error) {
      return (
        <StateMessage
          title="Could not load patients"
          description={error.message}
          actionLabel={params.size ? "Clear filters" : "Try again"}
          onAction={params.size ? clearParams : () => refetch()}
        />
      );
    }
    if (!data) {
      return (
        <div className="space-y-2" aria-label="Loading patients">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-14 w-full" />
          ))}
        </div>
      );
    }
    if (data.total === 0) {
      return (
        <StateMessage
          title="No patients found"
          description={filtered ? "Try a different search or filter." : "Add patients from a doctor's page."}
          actionLabel={filtered ? "Clear filters" : undefined}
          onAction={clearParams}
        />
      );
    }
    return (
      <div className={isPlaceholderData ? "opacity-60" : undefined} aria-busy={isPlaceholderData}>
        <PatientTable
          patients={data.items}
          showDoctor
          renderActions={(patient) => <PatientActions patient={patient} />}
        />
        <Pagination
          page={data.page}
          totalPages={data.totalPages}
          total={data.total}
          onPageChange={(page) => setParams({ page: String(page) })}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <SearchInput
        label="Search by name, email or phone"
        value={value("search")}
        onSearch={(search) => setParams({ search })}
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-5">
        <SelectFilter
          label="Condition"
          allLabel="All conditions"
          value={value("condition")}
          options={[...CONDITIONS]}
          onChange={(condition) => setParams({ condition })}
        />
        <SelectFilter
          label="Gender"
          allLabel="All genders"
          value={value("gender")}
          options={[...GENDERS]}
          onChange={(gender) => setParams({ gender })}
        />
        <SelectFilter
          label="Doctor"
          allLabel="All doctors"
          value={value("doctorId")}
          options={
            options?.doctors.map((doctor) => ({
              value: doctor._id,
              label: doctor.name,
            })) ?? []
          }
          onChange={(doctorId) => setParams({ doctorId })}
        />
        <DateFilter
          label="Admitted from"
          value={value("from")}
          max={value("to")}
          onChange={(from) => setParams({ from })}
        />
        <DateFilter
          label="Admitted to"
          value={value("to")}
          min={value("from")}
          onChange={(to) => setParams({ to })}
        />
      </div>
      {filtered && (
        <Button
          className={"hover:cursor-pointer"}
          variant="ghost"
          size="sm"
          onClick={clearParams}
        >
          Clear filters
        </Button>
      )}
      {renderResults()}
    </div>
  );
}
