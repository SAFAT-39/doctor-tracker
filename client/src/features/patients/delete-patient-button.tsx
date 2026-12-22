"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useDeletePatient, type Patient } from "./api";

export function DeletePatientButton({ patient }: { patient: Patient }) {
  const [open, setOpen] = useState(false);
  const deletePatient = useDeletePatient();

  function confirm() {
    deletePatient.mutate(patient._id, {
      onSuccess: () => {
        toast.success(`${patient.name} was deleted`);
        setOpen(false);
      },
      onError: (error) => toast.error(error.message),
    });
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <Button
            className={"hover: cursor-pointer"}
            variant="ghost"
            size="icon"
            aria-label={`Delete ${patient.name}`}
          />
        }
      >
        <Trash2 className="text-destructive" aria-hidden />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {patient.name}?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently removes the patient record.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={confirm}
            disabled={deletePatient.isPending}
          >
            {deletePatient.isPending ? "Deleting…" : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
