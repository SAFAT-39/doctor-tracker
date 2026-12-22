"use client";

import { DateFilter, SelectFilter } from "@/components/shared/filter-fields";
import { Pagination } from "@/components/shared/pagination";
import { SearchInput } from "@/components/shared/search-input";
import { StateMessage } from "@/components/shared/state-message";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useListParams } from "@/hooks/use-list-params";
import { useDoctorOptions, useDoctors } from "./api";
import { DoctorTable } from "./doctor-table";

export function DoctorList() {
  const { params, setParams, clearParams } = useListParams();
  const { data, error, isPlaceholderData, refetch } = useDoctors(params.toString());
  const { data: options } = useDoctorOptions();

  const value = (key: string) => params.get(key) ?? "";
  const filtered = ["search", "specialization", "hospital", "from", "to"].some((key) => params.has(key));

  function renderResults() {
    if (error) {
      return (
        <StateMessage
          title="Could not load doctors"
          description={error.message}
          actionLabel="Try again"
          onAction={() => refetch()}
        />
      );
    }
    if (!data) {
      return (
        <div className="space-y-2" aria-label="Loading doctors">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-14 w-full" />
          ))}
        </div>
      );
    }
    if (data.items.length === 0) {
      return (
        <StateMessage
          title="No doctors found"
          description={filtered ? "Try a different search or filter." : "No doctors have been added yet."}
          actionLabel={params.size ? "Clear filters" : undefined}
          onAction={clearParams}
        />
      );
    }
    return (
      <div className={isPlaceholderData ? "opacity-60" : undefined} aria-busy={isPlaceholderData}>
        <DoctorTable doctors={data.items} />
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
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <SelectFilter
          label="Specialization"
          allLabel="All specializations"
          value={value("specialization")}
          options={options?.specializations ?? []}
          onChange={(specialization) => setParams({ specialization })}
        />
        <SelectFilter
          label="Hospital"
          allLabel="All hospitals"
          value={value("hospital")}
          options={options?.hospitals ?? []}
          onChange={(hospital) => setParams({ hospital })}
        />
        <DateFilter
          label="Added from"
          value={value("from")}
          max={value("to")}
          onChange={(from) => setParams({ from })}
        />
        <DateFilter
          label="Added to"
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
