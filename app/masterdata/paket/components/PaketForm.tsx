"use client";

import { Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PaketData } from "@/types/paket";

const labelClassName = "text-sm font-medium text-slate-700 dark:text-slate-300";
const inputClassName =
  "h-12 rounded-2xl border-slate-200 bg-white font-normal placeholder:font-normal placeholder:text-slate-400 focus-visible:ring-purple-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-100 dark:placeholder:text-slate-500";

interface PaketFormProps {
  defaultValues?: PaketData;
  kodeOtomatis?: string;
}

export const PaketForm = ({ defaultValues, kodeOtomatis }: PaketFormProps) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {/* Kode Paket - full width */}
      <div className="col-span-1 space-y-2 sm:col-span-2">
        <Label
          htmlFor="kode_paket_display"
          className={labelClassName}
        >
          Kode Paket
        </Label>
        <div className="relative">
          <Input
            id="kode_paket_display"
            value={defaultValues?.kode_paket ?? kodeOtomatis ?? ""}
            readOnly
            className={`${inputClassName} cursor-not-allowed bg-slate-50 pr-10 font-mono font-semibold text-slate-500 dark:bg-slate-800/50`}
          />
          <Lock size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
        <input
          type="hidden"
          name="kode_paket"
          value={defaultValues?.kode_paket ?? kodeOtomatis ?? ""}
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">Dibuat otomatis, tidak bisa diubah manual</p>
      </div>

      {/* Nama Paket - full width */}
      <div className="col-span-1 space-y-2 sm:col-span-2">
        <Label
          htmlFor="nama_paket"
          className={labelClassName}
        >
          Nama Paket
        </Label>
        <Input
          id="nama_paket"
          name="nama_paket"
          placeholder="Paket Basic"
          defaultValue={defaultValues?.nama_paket}
          className={inputClassName}
          required
        />
      </div>

      {/* Kecepatan */}
      <div className="col-span-1 space-y-2">
        <Label
          htmlFor="kecepatan"
          className={labelClassName}
        >
          Kecepatan
        </Label>
        <Input
          id="kecepatan"
          name="kecepatan"
          placeholder="20 Mbps"
          defaultValue={defaultValues?.kecepatan}
          className={inputClassName}
          required
        />
      </div>

      {/* Harga */}
      <div className="col-span-1 space-y-2">
        <Label
          htmlFor="harga"
          className={labelClassName}
        >
          Harga
        </Label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400 pointer-events-none">
            Rp
          </span>
          <Input
            id="harga"
            name="harga"
            type="number"
            placeholder="150000"
            defaultValue={defaultValues?.harga}
            className={`${inputClassName} pl-10`}
            required
          />
        </div>
      </div>

      {/* Keterangan - full width */}
      <div className="col-span-1 space-y-2 sm:col-span-2">
        <Label
          htmlFor="keterangan"
          className={labelClassName}
        >
          Keterangan
        </Label>
        <textarea
          id="keterangan"
          name="keterangan"
          rows={3}
          placeholder="Keterangan tambahan (opsional)"
          defaultValue={defaultValues?.keterangan ?? ""}
          className="w-full resize-none rounded-2xl border border-slate-200 bg-white p-3.5 text-sm text-slate-700 placeholder:text-slate-400 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
      </div>
    </div>
  );
};