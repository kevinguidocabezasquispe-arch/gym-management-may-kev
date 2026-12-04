
"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MEMBERS_API } from "../../lib/api";

type FormValues = {
  name: string;
  photo: string;
  mobile: string;
  gender: string;
  memberNo: string;
  height: string;
  weight: string;
  chest: string;
  waist: string;
  birthDate: string;
  address: string;
  training: string;
  plan: string;
  batchTime: string;
  joiningDate: string;
  planExpiry: string;
  paidAmount: string;
  dueAmount: string;
  paymentMethod: string;
};

const today = () => {
  const date = new Date();
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
};

const nextMonth = (value: string) => {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00`);
  date.setMonth(date.getMonth() + 1);
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
};

// Comprime la fotografía para reducir el tamaño enviado a MockAPI.
function compressPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      const maxSize = 360;
      const scale = Math.min(
        1,
        maxSize / Math.max(image.width, image.height)
      );

      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);

      const context = canvas.getContext("2d");

      if (!context) {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("No se pudo procesar la fotografía."));
        return;
      }

      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(objectUrl);

          if (!blob) {
            reject(new Error("No se pudo comprimir la fotografía."));
            return;
          }

          const reader = new FileReader();

          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error("Error leyendo la fotografía."));
          reader.readAsDataURL(blob);
        },
        "image/jpeg",
        0.65
      );
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("La imagen seleccionada no es válida."));
    };

    image.src = objectUrl;
  });
}

const inputStyle =
  "h-11 w-full min-w-0 rounded-xl border border-white/15 bg-[#151515] px-3 text-[13px] text-white outline-none placeholder:text-gray-500 focus:border-[#a4d900] focus:ring-1 focus:ring-[#a4d900]/30";

const labelStyle =
  "mb-2 block text-[12px] font-bold text-[#b8e63b]";

export default function AddMemberForm() {
  const router = useRouter();

  const [form, setForm] = useState<FormValues>({
    name: "",
    photo: "",
    mobile: "",
    gender: "Male",
    memberNo: "7",
    height: "",
    weight: "",
    chest: "",
    waist: "",
    birthDate: "",
    address: "",
    training: "Trainer",
    plan: "General | 800",
    batchTime: "6:00am to 7:00am",
    joiningDate: today(),
    planExpiry: nextMonth(today()),
    paidAmount: "800",
    dueAmount: "0",
    paymentMethod: "Cash",
  });

  const [photoName, setPhotoName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Obtener automáticamente el siguiente número de miembro.
  useEffect(() => {
    let active = true;

    async function loadMemberNumber() {
      try {
        const response = await fetch(MEMBERS_API, {
          cache: "no-store",
        });

        if (!response.ok) throw new Error("API unavailable");

        const members = await response.json();

        if (!Array.isArray(members)) return;

        const highest = members.reduce(
          (max: number, member: Record<string, unknown>) => {
            const number = Math.max(
              Number(member.memberNo) || 0,
              Number(member.id) || 0
            );
            return Math.max(max, number);
          },
          0
        );

        if (active) {
          setForm((previous) => ({
            ...previous,
            memberNo: String(highest + 1),
          }));
        }
      } catch {
        // Se conserva el número inicial si la API no responde.
      }
    }

    void loadMemberNumber();

    return () => {
      active = false;
    };
  }, []);

  function updateField(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "joiningDate"
        ? { planExpiry: nextMonth(value) }
        : {}),
    }));
  }

  async function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Selecciona un archivo de imagen válido.");
      return;
    }

    try {
      setError("");
      const compressed = await compressPhoto(file);

      setForm((previous) => ({
        ...previous,
        photo: compressed,
      }));

      setPhotoName(file.name);
    } catch {
      setError("No se pudo cargar la fotografía.");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name.trim() || !form.mobile.trim()) {
      setError("Completa el nombre y el número de móvil.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        ...form,
        name: form.name.trim(),
        mobile: form.mobile.trim(),
        paidAmount: Number(form.paidAmount || 0),
        dueAmount: Number(form.dueAmount || 0),
      };

      const response = await fetch(MEMBERS_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("No se pudo guardar el miembro.");
      }

      setSuccess("¡Miembro registrado correctamente!");

      router.push("/members");
      router.refresh();
    } catch {
      setError("No se pudo guardar. Comprueba tu conexión con MockAPI.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="
      flex min-h-[100svh] w-full
      items-center justify-center
      bg-[#d9d9de] p-3 sm:p-5
    ">

      {/* MARCO DEL IPHONE */}

      <div className="
        relative h-[min(900px,calc(100svh-24px))]
        w-[min(430px,calc(100vw-24px))]
        rounded-[42px] border-[7px]
        border-[#252525] bg-[#111]
        p-[5px]
        shadow-[0_12px_45px_rgba(0,0,0,0.40)]
      ">

        {/* BOTONES LATERALES DECORATIVOS */}
        <div className="absolute -right-[8px] top-28 h-16 w-[3px] rounded-r bg-[#555]" />
        <div className="absolute -left-[8px] top-24 h-12 w-[3px] rounded-l bg-[#555]" />

        {/* PANTALLA INTERNA */}

        <div className="
          relative flex h-full min-h-0
          flex-col overflow-hidden
          rounded-[32px] bg-[#070707]
        ">

          {/* BARRA DE ESTADO */}

          <div className="
            relative flex h-8 shrink-0
            items-center justify-between
            px-5 text-[10px] text-white
          ">
            <span>9:41</span>

            <div className="
              absolute left-1/2 top-1/2
              h-[17px] w-[90px]
              -translate-x-1/2 -translate-y-1/2
              rounded-full bg-[#161616]
            " />

            <span>● ● ▰</span>
          </div>

          {/* ENCABEZADO */}

          <header className="
            flex h-[58px] shrink-0
            items-center justify-between
            bg-[#a4d900] px-4 text-black
          ">
            <Link
              href="/members"
              aria-label="Volver a miembros"
              className="text-3xl leading-none"
            >
              ‹
            </Link>

            <div className="text-center">
              <h1 className="text-[17px] font-black">
                Add Member
              </h1>
              <p className="text-[9px] font-semibold tracking-wider">
                GYM MANAGEMENT
              </p>
            </div>

            <span className="w-6" />
          </header>

          {/* FORMULARIO CON SCROLL INTERNO */}

          <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col"
          >

            <div className="
              min-h-0 flex-1
              overflow-y-auto overscroll-contain
              px-4 pb-5 pt-4
            ">

              {/* FOTOGRAFÍA */}

              <section className="
                mb-4 rounded-2xl
                border border-[#789e19]
                bg-[#101010] p-3
              ">
                <div className="flex items-center gap-3">

                  <div className="
                    flex h-[68px] w-[68px]
                    shrink-0 items-center justify-center
                    overflow-hidden rounded-full
                    border-2 border-[#a4d900]
                    bg-[#202020]
                  ">
                    {form.photo ? (
                      <img
                        src={form.photo}
                        alt="Foto del miembro"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl text-[#a4d900]">
                        ♙
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="mb-2 text-xs font-bold text-[#b8e63b]">
                      Member Photo
                    </p>

                    <label
                      htmlFor="member-photo"
                      className="
                        inline-flex cursor-pointer
                        items-center gap-2
                        rounded-lg bg-[#a4d900]
                        px-3 py-2
                        text-[11px] font-bold text-black
                      "
                    >
                      ↑ Upload Photo
                    </label>

                    <input
                      id="member-photo"
                      type="file"
                      accept="image/*"
                      onChange={handlePhoto}
                      className="hidden"
                    />

                    <p className="mt-2 truncate text-[10px] text-gray-400">
                      {photoName || "Select a profile photo"}
                    </p>
                  </div>

                </div>
              </section>

              {/* INFORMACIÓN PERSONAL */}

              <section className="
                mb-4 rounded-2xl
                border border-[#789e19]
                bg-[#101010] p-3
              ">
                <h2 className="mb-4 text-[13px] font-black text-[#b8e63b]">
                  01. Personal Information
                </h2>

                <label className="mb-4 block">
                  <span className={labelStyle}>
                    Full Name *
                  </span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Enter full name"
                    required
                    className={inputStyle}
                  />
                </label>

                <label className="mb-4 block">
                  <span className={labelStyle}>
                    Mobile Number *
                  </span>
                  <input
                    type="tel"
                    name="mobile"
                    value={form.mobile}
                    onChange={updateField}
                    placeholder="Enter mobile number"
                    required
                    className={inputStyle}
                  />
                </label>

                <div className="mb-4">
                  <span className={labelStyle}>Gender</span>

                  <div className="flex flex-wrap gap-5">
                    {[
                      { value: "Male", label: "Male" },
                      { value: "Female", label: "Female" },
                    ].map((item) => (
                      <label
                        key={item.value}
                        className="flex cursor-pointer items-center gap-2 text-xs text-white"
                      >
                        <input
                          type="radio"
                          name="gender"
                          value={item.value}
                          checked={form.gender === item.value}
                          onChange={updateField}
                          className="h-4 w-4 accent-[#a4d900]"
                        />
                        {item.label}
                      </label>
                    ))}
                  </div>
                </div>

                <label className="mb-4 block">
                  <span className={labelStyle}>
                    Member Number
                  </span>
                  <input
                    name="memberNo"
                    value={form.memberNo}
                    readOnly
                    className={`${inputStyle} border-[#789e19] text-[#b8e63b]`}
                  />
                </label>

                <label className="mb-1 block">
                  <span className={labelStyle}>
                    Date of Birth
                  </span>
                  <input
                    type="date"
                    name="birthDate"
                    value={form.birthDate}
                    onChange={updateField}
                    className={inputStyle}
                    style={{ colorScheme: "dark" }}
                  />
                </label>

                <label className="mt-4 block">
                  <span className={labelStyle}>
                    Address
                  </span>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={updateField}
                    placeholder="Enter address"
                    rows={2}
                    className={`${inputStyle} h-auto resize-none py-3`}
                  />
                </label>
              </section>

              {/* MEDIDAS CORPORALES */}

              <section className="
                mb-4 rounded-2xl
                border border-[#789e19]
                bg-[#101010] p-3
              ">
                <h2 className="mb-4 text-[13px] font-black text-[#b8e63b]">
                  02. Body Measurements
                </h2>

                <div className="grid grid-cols-2 gap-3">

                  {[
                    { name: "height", label: "Height", placeholder: "e.g. 1.70 m" },
                    { name: "weight", label: "Weight", placeholder: "e.g. 70 kg" },
                    { name: "chest", label: "Chest", placeholder: "Measurement" },
                    { name: "waist", label: "Waist", placeholder: "Measurement" },
                  ].map((item) => (
                    <label key={item.name} className="min-w-0">
                      <span className={labelStyle}>
                        {item.label}
                      </span>
                      <input
                        name={item.name}
                        value={form[item.name as keyof FormValues]}
                        onChange={updateField}
                        placeholder={item.placeholder}
                        className={inputStyle}
                      />
                    </label>
                  ))}

                </div>
              </section>

              {/* ENTRENAMIENTO Y PLAN */}

              <section className="
                mb-4 rounded-2xl
                border border-[#789e19]
                bg-[#101010] p-3
              ">
                <h2 className="mb-4 text-[13px] font-black text-[#b8e63b]">
                  03. Training & Membership
                </h2>

                <div className="mb-4">
                  <span className={labelStyle}>
                    Training Type
                  </span>

                  <div className="flex flex-wrap gap-5">
                    {["Trainer", "Personal"].map((item) => (
                      <label
                        key={item}
                        className="flex cursor-pointer items-center gap-2 text-xs text-white"
                      >
                        <input
                          type="radio"
                          name="training"
                          value={item}
                          checked={form.training === item}
                          onChange={updateField}
                          className="h-4 w-4 accent-[#a4d900]"
                        />
                        {item}
                      </label>
                    ))}
                  </div>
                </div>

                <label className="mb-4 block">
                  <span className={labelStyle}>
                    Membership Plan
                  </span>
                  <select
                    name="plan"
                    value={form.plan}
                    onChange={updateField}
                    className={inputStyle}
                  >
                    <option value="General | 800">General | 800</option>
                    <option value="Premium | 1000">Premium | 1000</option>
                    <option value="Golden | 1200">Golden | 1200</option>
                  </select>
                </label>

                <label className="mb-4 block">
                  <span className={labelStyle}>
                    Batch Time
                  </span>
                  <select
                    name="batchTime"
                    value={form.batchTime}
                    onChange={updateField}
                    className={inputStyle}
                  >
                    <option>6:00am to 7:00am</option>
                    <option>7:00am to 8:00am</option>
                    <option>8:00am to 9:00am</option>
                    <option>9:00am to 10:00am</option>
                    <option>5:00pm to 6:00pm</option>
                    <option>6:00pm to 7:00pm</option>
                    <option>7:00pm to 8:00pm</option>
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="min-w-0">
                    <span className={labelStyle}>
                      Joining Date
                    </span>
                    <input
                      type="date"
                      name="joiningDate"
                      value={form.joiningDate}
                      onChange={updateField}
                      className={inputStyle}
                      style={{ colorScheme: "dark" }}
                    />
                  </label>

                  <label className="min-w-0">
                    <span className={labelStyle}>
                      Plan Expiry
                    </span>
                    <input
                      type="date"
                      name="planExpiry"
                      value={form.planExpiry}
                      onChange={updateField}
                      className={inputStyle}
                      style={{ colorScheme: "dark" }}
                    />
                  </label>
                </div>
              </section>

              {/* PAGOS */}

              <section className="
                mb-3 rounded-2xl
                border border-[#789e19]
                bg-[#101010] p-3
              ">
                <h2 className="mb-4 text-[13px] font-black text-[#b8e63b]">
                  04. Payment Information
                </h2>

                <div className="grid grid-cols-2 gap-3">

                  <label className="min-w-0">
                    <span className={labelStyle}>
                      Paid Amount
                    </span>
                    <input
                      type="number"
                      min="0"
                      name="paidAmount"
                      value={form.paidAmount}
                      onChange={updateField}
                      className={inputStyle}
                    />
                  </label>

                  <label className="min-w-0">
                    <span className={labelStyle}>
                      Due Amount
                    </span>
                    <input
                      type="number"
                      min="0"
                      name="dueAmount"
                      value={form.dueAmount}
                      onChange={updateField}
                      className={inputStyle}
                    />
                  </label>

                </div>

                <label className="mt-4 block">
                  <span className={labelStyle}>
                    Payment Method
                  </span>
                  <select
                    name="paymentMethod"
                    value={form.paymentMethod}
                    onChange={updateField}
                    className={inputStyle}
                  >
                    <option>Cash</option>
                    <option>Card</option>
                    <option>Transfer</option>
                  </select>
                </label>
              </section>

              {error && (
                <p
                  role="alert"
                  className="mb-3 rounded-lg border border-red-800 bg-red-950/30 p-3 text-xs text-red-400"
                >
                  {error}
                </p>
              )}

              {success && (
                <p className="mb-3 text-center text-xs text-[#b8e63b]">
                  {success}
                </p>
              )}

            </div>

            {/* BOTÓN GUARDAR FIJO DENTRO DEL TELÉFONO */}

            <footer className="
              shrink-0 border-t border-white/10
              bg-[#090909] px-4 pb-3 pt-3
            ">
              <button
                type="submit"
                disabled={saving}
                className="
                  flex h-12 w-full
                  items-center justify-center
                  rounded-xl bg-[#a4d900]
                  text-sm font-black text-black
                  shadow-[0_4px_15px_rgba(164,217,0,0.18)]
                  transition-all
                  active:scale-[0.98]
                  disabled:cursor-wait disabled:opacity-60
                "
              >
                {saving ? "SAVING MEMBER..." : "SAVE MEMBER"}
              </button>
            </footer>

          </form>
        </div>
      </div>
    </main>
  );
}
