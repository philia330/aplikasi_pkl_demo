"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { MaterialData } from "@/types/material";

const labelClassName = "text-sm font-medium text-slate-700 dark:text-slate-300";
const inputClassName =
  "h-12 rounded-2xl border-slate-200 bg-white font-normal placeholder:font-normal placeholder:text-slate-400 focus-visible:ring-purple-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-100 dark:placeholder:text-slate-500";

interface MaterialFormProps {
  defaultValues?: MaterialData;
  kodeOtomatis?: string;
}

export const MaterialForm = ({ defaultValues, kodeOtomatis }: MaterialFormProps) => {
  const [kondisi, setKondisi] = useState<"BAIK" | "RUSAK">(defaultValues?.kondisi ?? "BAIK");

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {/* Kode Material - full width */}
      <div className="col-span-1 space-y-2 sm:col-span-2">
        <Label
          htmlFor="kode_material_display"
          className={labelClassName}
        >
          Kode Material
        </Label>
        <div className="relative">
          <Input
            id="kode_material_display"
            value={defaultValues?.kode_material ?? kodeOtomatis ?? ""}
            readOnly
            className={`${inputClassName} cursor-not-allowed bg-slate-50 pr-10 font-mono font-semibold text-slate-500 dark:bg-slate-800/50`}
          />
          <Lock size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">Dibuat otomatis, tidak bisa diubah manual</p>
      </div>

      {/* Nama Material - full width */}
      <div className="col-span-1 space-y-2 sm:col-span-2">
        <Label
          htmlFor="nama_material"
          className={labelClassName}
        >
          Nama Material
        </Label>
        <Input
          id="nama_material"
          name="nama_material"
          placeholder="Masukkan nama material"
          defaultValue={defaultValues?.nama_material}
          className={inputClassName}
          required
        />
      </div>

      {/* Stok */}
      <div className="col-span-1 space-y-2">
        <Label
          htmlFor="stok"
          className={labelClassName}
        >
          Stok
        </Label>
        <Input
          id="stok"
          name="stok"
          type="number"
          min={0}
          placeholder="0"
          defaultValue={defaultValues?.stok ?? 0}
          className={inputClassName}
          required
        />
      </div>

      {/* Minimal Stok */}
      <div className="col-span-1 space-y-2">
        <Label
          htmlFor="minimal_stok"
          className={labelClassName}
        >
          Minimal Stok
        </Label>
        <Input
          id="minimal_stok"
          name="minimal_stok"
          type="number"
          min={0}
          placeholder="5"
          defaultValue={defaultValues?.minimal_stok ?? 5}
          className={inputClassName}
          required
        />
      </div>

      {/* Satuan */}
      <div className="col-span-1 space-y-2">
        <Label
          htmlFor="satuan"
          className={labelClassName}
        >
          Satuan
        </Label>
        <Input
          id="satuan"
          name="satuan"
          placeholder="Masukkan satuan, contoh: Meter, PCS, Unit"
          defaultValue={defaultValues?.satuan}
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
            placeholder="Masukkan harga material"
            defaultValue={defaultValues?.harga}
            className={`${inputClassName} pl-10`}
            required
          />
        </div>
      </div>

      {/* Kondisi - full width di mobile, 1 kolom di desktop */}
      <div className="col-span-1 space-y-2 sm:col-span-2">
        <Label className={labelClassName}>
          Kondisi
        </Label>
        <Select value={kondisi} onValueChange={(v) => setKondisi((v ?? "BAIK") as "BAIK" | "RUSAK")}>
          <SelectTrigger className={`${inputClassName} w-full`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <SelectItem value="BAIK">Baik</SelectItem>
            <SelectItem value="RUSAK">Rusak</SelectItem>
          </SelectContent>
        </Select>
        <input type="hidden" name="kondisi" value={kondisi} />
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
          placeholder="Tulis keterangan tambahan di sini (opsional)"
          defaultValue={defaultValues?.keterangan ?? ""}
          className="w-full resize-none rounded-2xl border border-slate-200 bg-white p-3.5 text-sm text-slate-700 placeholder:text-slate-400 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
      </div>
    </div>
  );
};