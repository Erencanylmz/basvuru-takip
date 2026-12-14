import { useState } from "react";
import ApplicationForm from "../components/ApplicationForm.jsx";
import ApplicationList from "../components/ApplicationList.jsx";
import StatsBar from "../components/StatsBar.jsx";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

export default function Dashboard() {
  const [applications, setApplications] = useLocalStorage("basvurular", []);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("all");

  // EKLE
  const addApplication = (data) =>
    setApplications([{ ...data, id: crypto.randomUUID() }, ...applications]);

  // GÜNCELLE
  const updateApplication = (data) => {
    setApplications(applications.map((a) => (a.id === data.id ? data : a)));
    setEditing(null);
  };

  // SİL
  const deleteApplication = (id) => {
    setApplications(applications.filter((a) => a.id !== id));
    if (editing?.id === id) setEditing(null);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-6">
        <h1 className="font-display text-3xl font-bold">Başvuru Takibi</h1>
        <p className="text-muted">Yaptığın iş başvurularını tek yerden takip et.</p>
      </header>

      <StatsBar applications={applications} />

      <div className="mt-6 grid gap-6 md:grid-cols-[340px_1fr]">
        <div className="md:sticky md:top-6 md:self-start">
          <ApplicationForm
            key={editing?.id ?? "new"}
            editing={editing}
            onSubmit={editing ? updateApplication : addApplication}
            onCancel={() => setEditing(null)}
          />
        </div>

        {/* LİSTELE */}
        <ApplicationList
          applications={applications}
          filter={filter}
          onFilter={setFilter}
          onEdit={(a) => {
            setEditing(a);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onDelete={deleteApplication}
        />
      </div>
    </div>
  );
}
