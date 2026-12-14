/**
 * @typedef {Object} Application
 * @property {string} id
 * @property {string} company   Şirket adı
 * @property {string} position  Pozisyon
 * @property {"applied"|"interview"|"offer"|"rejected"} status
 * @property {string} date      Başvuru tarihi (YYYY-MM-DD)
 * @property {string} note      Not
 */

export const STATUSES = [
  { value: "applied", label: "Başvuruldu", bar: "bg-sky-600", chip: "bg-sky-100 text-sky-900" },
  { value: "interview", label: "Mülakat", bar: "bg-amber-500", chip: "bg-amber-100 text-amber-900" },
  { value: "offer", label: "Teklif geldi", bar: "bg-emerald-600", chip: "bg-emerald-100 text-emerald-900" },
  { value: "rejected", label: "Olumsuz", bar: "bg-slate-400", chip: "bg-slate-200 text-slate-700" },
];

export const getStatus = (value) => STATUSES.find((s) => s.value === value) ?? STATUSES[0];

export const today = () => new Date().toISOString().slice(0, 10);

/** @returns {Omit<Application, "id">} */
export const emptyApplication = () => ({
  company: "",
  position: "",
  status: "applied",
  date: today(),
  note: "",
});
