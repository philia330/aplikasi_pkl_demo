"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Loader2, Pencil, Plus, Upload, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { JenisKelamin, Role } from "@prisma/client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { createUser, updateUser } from "../actions";

type UserData = {
  id_user: number;
  nama: string;
  username: string;
  email: string | null;
  no_hp: string | null;
  foto: string | null;
  role:
    | "ADMIN"
    | "LEADER"
    | "SALES"
    | "TEKNISI"
    | "LOGISTIK";
  jkl:
    | "LAKI_LAKI"
    | "PEREMPUAN";
  status: boolean;
};

type Props = {
  mode: "create" | "edit";
  data?: UserData;
};

const ROLE_LABEL: Record<Role, string> = {
  ADMIN: "ADMIN",
  LEADER: "LEADER",
  SALES: "SALES",
  TEKNISI: "TEKNISI",
  LOGISTIK: "LOGISTIK",
};

const JKL_LABEL: Record<JenisKelamin, string> = {
  LAKI_LAKI: "Laki-laki",
  PEREMPUAN: "Perempuan",
};

const fieldLabelClassName =
  "text-sm font-medium text-slate-700 dark:text-slate-300";
const fieldInputClassName =
  "h-12 rounded-2xl border-slate-200 bg-white font-normal placeholder:font-normal placeholder:text-slate-400 focus-visible:ring-purple-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-100 dark:placeholder:text-slate-500";

export function UserFormDialog({
  mode,
  data,
}: Props) {
  const [open, setOpen] =
    useState(false);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [preview, setPreview] =
    useState<string | null>(
      data?.foto ?? null
    );

  const [role, setRole] =
    useState<Role | "">(
      data?.role ?? ""
    );

  const [jkl, setJkl] =
    useState<JenisKelamin | "">(
      data?.jkl ?? ""
    );

  const [status, setStatus] =
    useState<"true" | "false">(
      data?.status
        ? "true"
        : "false"
    );

  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordEditable, setPasswordEditable] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    return () => {
      if (
        preview &&
        preview.startsWith("blob:")
      ) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const resetForm = () => {
    formRef.current?.reset();
    setPassword("");
    setPasswordEditable(false);

    if (mode === "create") {
      setRole("");
      setJkl("");
      setStatus("true");
      setPreview(null);
      setShowPassword(false);
    } else {
      setRole(data?.role ?? "");
      setJkl(data?.jkl ?? "");
      setStatus(
        data?.status
          ? "true"
          : "false"
      );
      setPreview(data?.foto ?? null);
      setShowPassword(false);
    }
  };

  const handleOpenChange = (
    value: boolean
  ) => {
    setOpen(value);

    if (value) {
      resetForm();
    }
  };

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const resetPhotoSelection = () => {
      e.currentTarget.value = "";

      if (preview?.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }

      setPreview(data?.foto ?? null);
    };
    const file =
      e.target.files?.[0];

    if (!file) return;

    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      toast.error(
        "File harus berupa JPG, PNG, atau WEBP"
      );
      resetPhotoSelection();
      return;
    }

    if (
      file.size >
      2 * 1024 * 1024
    ) {
      toast.error(
        "Ukuran foto maksimal 2MB"
      );
      resetPhotoSelection();
      return;
    }

    if (
      preview &&
      preview.startsWith("blob:")
    ) {
      URL.revokeObjectURL(preview);
    }

    setPreview(
      URL.createObjectURL(file)
    );
  };

  // Cuma boleh angka, maksimal 13 digit -- batas wajar nomor HP Indonesia
  const handleNoHpChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 13);
    e.target.value = digitsOnly;
  };

  const handleSubmit = async (
    formData: FormData
  ) => {
    if (!role || !jkl) {
      toast.error(
        "Role dan Jenis Kelamin wajib dipilih."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      if (mode === "create") {
        await createUser(formData);

        toast.success(
          "User berhasil ditambahkan"
        );
      } else if (data) {
        await updateUser(
          data.id_user,
          formData
        );

        toast.success(
          "User berhasil diperbarui"
        );
      }

      setOpen(false);
      resetForm();
    } catch (err) {
      console.error(err);

      toast.error(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={
        handleOpenChange
      }
    >
      <DialogTrigger
        render={
          mode === "create" ? (
            <Button
              className="h-12 w-full cursor-pointer rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-sky-500 font-semibold text-white transition-transform hover:scale-105 active:scale-95 sm:w-auto"
            />
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className="cursor-pointer rounded-xl active:scale-90 transition-transform"
            />
          )
        }
      >
        {mode === "create" ? (
          <>
            <Plus className="mr-2 h-4 w-4" />
            Tambah User
          </>
        ) : (
          <Pencil className="h-4 w-4 text-orange-500 hover:text-orange-600 active:scale-90 transition-all dark:text-orange-400 dark:hover:text-orange-300" />
        )}
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-slate-900 dark:text-slate-100">
            {mode === "create"
              ? "Tambah User"
              : "Edit User"}
          </DialogTitle>
          <DialogDescription className="text-slate-500 dark:text-slate-400">
            Lengkapi data user di bawah ini.
          </DialogDescription>
        </DialogHeader>

        <form
          ref={formRef}
          action={handleSubmit}
          autoComplete="off"
          className="space-y-4"
        >
          <div className="px-1 py-1">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label className={fieldLabelClassName}>Foto User</Label>

                <div className="flex items-center gap-4">
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50">
                    {preview ? (
                      <Image
                        src={preview}
                        alt="Preview Foto"
                        width={96}
                        height={96}
                        unoptimized={preview.startsWith("blob:")}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-xs text-slate-400">
                        No Image
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="foto"
                      className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Upload size={18} />
                      Pilih Foto
                    </label>

                    <Input
                      id="foto"
                      name="foto"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageChange}
                      className="hidden"
                    />

                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      JPG, PNG, WEBP maksimal 2MB
                    </p>
                  </div>
                </div>
              </div>

            <div className="space-y-2">
              <Label htmlFor="nama" className={fieldLabelClassName}>Nama</Label>
              <Input
                id="nama"
                name="nama"
                defaultValue={data?.nama}
                placeholder="Masukkan nama lengkap"
                required
                className={fieldInputClassName}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="username" className={fieldLabelClassName}>Username</Label>
              <Input
                id="username"
                name="username"
                defaultValue={data?.username}
                placeholder="Masukkan username"
                required
                autoComplete="off"
                className={fieldInputClassName}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="password" className={fieldLabelClassName}>Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="off"
                  readOnly={!passwordEditable}
                  onFocus={() => setPasswordEditable(true)}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required={mode === "create"}
                  placeholder={
                    mode === "edit"
                      ? "Kosongkan jika tidak diubah"
                      : "Masukkan password"
                  }
                  className={`${fieldInputClassName} pr-12`}
                />
                <input type="hidden" name="password" value={password} />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
                  title={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:col-span-2 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email" className={fieldLabelClassName}>Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  defaultValue={data?.email ?? ""}
                  placeholder="email@gmail.com"
                  className={fieldInputClassName}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="no_hp" className={fieldLabelClassName}>No HP</Label>
                <Input
                  id="no_hp"
                  name="no_hp"
                  type="tel"
                  inputMode="numeric"
                  maxLength={13}
                  defaultValue={data?.no_hp ?? ""}
                  onChange={handleNoHpChange}
                  placeholder="08xxxxxxxxxx"
                  className={fieldInputClassName}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="jkl" className={fieldLabelClassName}>Jenis Kelamin</Label>
              <Select
                value={jkl}
                onValueChange={(value) =>
                  setJkl(value as JenisKelamin)
                }
              >
                <SelectTrigger id="jkl" className={`${fieldInputClassName} w-full`}>
                  <SelectValue placeholder="Pilih Jenis Kelamin">
                    {(value: string) => JKL_LABEL[value as JenisKelamin] ?? "Pilih Jenis Kelamin"}
                  </SelectValue>
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="LAKI_LAKI">
                    Laki-laki
                  </SelectItem>

                  <SelectItem value="PEREMPUAN">
                    Perempuan
                  </SelectItem>
                </SelectContent>
              </Select>

              <input
                type="hidden"
                name="jkl"
                value={jkl}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role" className={fieldLabelClassName}>Role</Label>
              <Select
                value={role}
                onValueChange={(value) =>
                  setRole(value as Role)
                }
              >
                <SelectTrigger id="role" className={`${fieldInputClassName} w-full`}>
                  <SelectValue placeholder="Pilih Role">
                    {(value: string) => ROLE_LABEL[value as Role] ?? "Pilih Role"}
                  </SelectValue>
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="ADMIN">
                    ADMIN
                  </SelectItem>

                  <SelectItem value="LEADER">
                    LEADER
                  </SelectItem>

                  <SelectItem value="SALES">
                    SALES
                  </SelectItem>

                  <SelectItem value="TEKNISI">
                    TEKNISI
                  </SelectItem>

                  <SelectItem value="LOGISTIK">
                    LOGISTIK
                  </SelectItem>
                </SelectContent>
              </Select>

              <input
                type="hidden"
                name="role"
                value={role}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="status" className={fieldLabelClassName}>Status</Label>
              <Select
                value={status}
                onValueChange={(value) =>
                  setStatus(value as "true" | "false")
                }
              >
                <SelectTrigger id="status" className={`${fieldInputClassName} w-full`}>
                  <SelectValue>
                    {(value: string) => (value === "true" ? "Aktif" : "Nonaktif")}
                  </SelectValue>
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="true">
                    Aktif
                  </SelectItem>

                  <SelectItem value="false">
                    Nonaktif
                  </SelectItem>
                </SelectContent>
              </Select>

              <input
                type="hidden"
                name="status"
                value={status}
              />
            </div>
            </div>
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-2xl border-slate-200 transition-transform hover:scale-105 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              onClick={() => {
                setOpen(false);
                resetForm();
              }}
              disabled={isSubmitting}
            >
              Batal
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting || !role || !jkl}
              className="h-11 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-sky-500 font-semibold text-white shadow-md transition-transform hover:scale-105 active:scale-95"
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting
                ? "Menyimpan..."
                : mode === "create"
                ? "Tambah User"
                : "Simpan Perubahan"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}