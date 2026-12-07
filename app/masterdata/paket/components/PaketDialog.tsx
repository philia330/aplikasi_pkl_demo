"use client";

import { useState, useTransition } from "react";
import { Plus, Pencil, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PaketForm } from "@/app/masterdata/paket/components/PaketForm";
import { createPaket, updatePaket } from "@/app/masterdata/paket/actions";
import { useRouter } from "next/navigation";
import type { PaketData } from "@/types/paket";

interface PaketDialogProps {
  mode: "create" | "edit";
  paket?: PaketData;
  kodeOtomatis?: string;
}

export const PaketDialog = ({ mode, paket, kodeOtomatis }: PaketDialogProps) => {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = (formData: FormData) => {
    setErrorMsg(null);
    startTransition(async () => {
      try {
        if (mode === "create") {
          await createPaket(formData);
        } else if (paket) {
          await updatePaket(paket.id_paket, formData);
        }
        setOpen(false);
        router.refresh();
        router.push("/workspace?view=paket");
      } catch (err: unknown) {
        const error = err as Error;
        setErrorMsg(error.message ?? "Terjadi kesalahan, coba lagi.");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {mode === "create" ? (
          <Button className="h-12 rounded-2xl font-semibold bg-gradient-to-r from-purple-600 via-fuchsia-500 to-sky-500 text-white w-full sm:w-auto active:scale-95 hover:scale-105 transition-transform shadow-md hover:shadow-lg">
            <Plus className="mr-2 h-4 w-4" /> Tambah Paket
          </Button>
        ) : (
          <Button variant="ghost" size="icon" className="cursor-pointer rounded-xl active:scale-90 transition-transform">
            <Pencil className="h-4 w-4 text-orange-500 hover:text-orange-600 active:scale-90 transition-all dark:text-orange-400 dark:hover:text-orange-300" />
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-slate-900 dark:text-slate-100">
            {mode === "create" ? "Tambah Paket" : "Edit Paket"}
          </DialogTitle>
          <DialogDescription className="text-slate-500 dark:text-slate-400">
            Lengkapi nama, kecepatan, dan harga paket internet.
          </DialogDescription>
        </DialogHeader>

        <form action={handleSubmit} className="space-y-4">
          <PaketForm defaultValues={paket} kodeOtomatis={kodeOtomatis} />

          {errorMsg && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600 dark:bg-red-500/10 dark:text-red-400">
              {errorMsg}
            </p>
          )}

          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              className="h-11 flex-1 rounded-2xl transition-transform hover:scale-105 active:scale-95 sm:flex-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="h-11 flex-1 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-sky-500 font-semibold text-white shadow-md transition-transform hover:scale-105 hover:shadow-lg active:scale-95 sm:flex-none"
            >
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Simpan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};