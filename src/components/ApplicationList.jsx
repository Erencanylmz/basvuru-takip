import { STATUSES, getStatus } from "../interfaces/application.js";

const fmt = (d) => (d ? new Date(d).toLocaleDateString("tr-TR") : "—");

export default function ApplicationList({ applications, filter, onFilter, onEdit, onDelete }) {
  const visible = filter === "all" ? applications : applications.filter((a) => a.status === filter);

  return (
    <section>
      <div className="mb-3 flex flex-wrap gap-2">
        {[{ value: "all", label: "Tümü" }, ...STATUSES].map((s) => (
          <button
            key={s.value}
            onClick={() => onFilter(s.value)}
            aria-pressed={filter === s.value}
            className={`rounded-full px-3 py-1 text-sm ${
              filter === s.value ? "bg-ink text-white" : "bg-white text-muted hover:text-ink"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line bg-white/60 p-8 text-center text-muted">
          {applications.length === 0
            ? "Henüz başvuru yok. Soldaki formdan ilk başvurunu ekle."
            : "Bu durumda başvuru yok."}
        </p>
      ) : (
        <ul className="space-y-3">
          {visible.map((a) => {
            const st = getStatus(a.status);
            return (
              <li key={a.id} className="flex overflow-hidden rounded-xl bg-white shadow-sm">
                <span className={`w-1.5 shrink-0 ${st.bar}`} aria-hidden="true" />
                <div className="flex-1 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-tight">{a.company}</h3>
                      <p className="text-sm text-muted">{a.position}</p>
                    </div>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${st.chip}`}>{st.label}</span>
                  </div>
                  {a.note && <p className="mt-2 max-w-prose text-sm">{a.note}</p>}
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-muted">Başvuru: {fmt(a.date)}</span>
                    <span className="flex gap-3">
                      <button onClick={() => onEdit(a)} className="font-medium text-brand hover:underline">Düzenle</button>
                      <button
                        onClick={() => window.confirm(`${a.company} başvurusu silinsin mi?`) && onDelete(a.id)}
                        className="font-medium text-red-700 hover:underline"
                      >
                        Sil
                      </button>
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
