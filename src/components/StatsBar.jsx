import { STATUSES } from "../interfaces/application.js";

export default function StatsBar({ applications }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-4">
      {STATUSES.map((s) => (
        <div key={s.value} className="bg-white px-4 py-3">
          <dt className="flex items-center gap-2 text-sm text-muted">
            <span className={`h-2.5 w-2.5 rounded-full ${s.bar}`} />
            {s.label}
          </dt>
          <dd className="font-display text-2xl font-semibold">
            {applications.filter((a) => a.status === s.value).length}
          </dd>
        </div>
      ))}
    </dl>
  );
}
