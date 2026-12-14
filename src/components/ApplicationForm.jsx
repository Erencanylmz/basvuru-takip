import { useState } from "react";
import { STATUSES, emptyApplication } from "../interfaces/application.js";

const field =
  "mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-sm";

export default function ApplicationForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(editing ?? emptyApplication());
  const isEdit = Boolean(editing);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.position.trim()) return;
    onSubmit({ ...form, company: form.company.trim(), position: form.position.trim() });
    if (!isEdit) setForm(emptyApplication());
  };

  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl bg-white p-5 shadow-sm">
      <h2 className="font-display text-lg font-semibold">
        {isEdit ? "Başvuruyu düzenle" : "Yeni başvuru ekle"}
      </h2>

      <label className="block text-sm font-medium">
        Şirket
        <input name="company" value={form.company} onChange={change} required className={field} placeholder="Örn. Metasoft" />
      </label>

      <label className="block text-sm font-medium">
        Pozisyon
        <input name="position" value={form.position} onChange={change} required className={field} placeholder="Örn. Junior yazılım geliştirici" />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium">
          Durum
          <select name="status" value={form.status} onChange={change} className={field}>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          Başvuru tarihi
          <input type="date" name="date" value={form.date} onChange={change} className={field} />
        </label>
      </div>

      <label className="block text-sm font-medium">
        Not
        <textarea name="note" value={form.note} onChange={change} rows={3} className={field} placeholder="İlan linki, iletişim kişisi, mülakat tarihi…" />
      </label>

      <div className="flex gap-2">
        <button type="submit" className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand/90">
          {isEdit ? "Değişiklikleri kaydet" : "Başvuruyu ekle"}
        </button>
        {isEdit && (
          <button type="button" onClick={onCancel} className="rounded-md border border-line px-4 py-2 text-sm">
            Vazgeç
          </button>
        )}
      </div>
    </form>
  );
}
