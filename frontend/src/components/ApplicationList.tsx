import { useEffect, useState } from "react";
import API from "../api/applicationApi";
import EditApplication from "./EditApplication";
import DashboardStats from "./DashboardStats";

type Application = {
  id: string;
  companyName: string;
  jobTitle: string;
  jobType: string;
  status: string;
  appliedDate: string;
  notes?: string;
};

function ApplicationList() {
  const [applications, setApplications] = useState<Application[]>([]);

  const [editing, setEditing] = useState<Application | null>(null);

  const [statusFilter, setStatusFilter] = useState("");

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true);

        const params = new URLSearchParams();

        if (statusFilter) params.append("status", statusFilter);
        if (search) params.append("search", search);

        const response = await API.get(`/applications?${params.toString()}`);

        setApplications(response.data);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [statusFilter, search]);

  const deleteApplication = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?",
    );

    if (!confirmDelete) return;

    await API.delete(`/applications/${id}`);

    setApplications(applications.filter((app) => app.id !== id));
  };

  const refreshApplications = async () => {
    const response = await API.get("/applications");

    setApplications(response.data);
  };

  return (
    <div>
      <div className="filters">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All</option>

          <option value="Applied">Applied</option>

          <option value="Interviewing">Interviewing</option>

          <option value="Offer">Offer</option>

          <option value="Rejected">Rejected</option>
        </select>

        <input
          placeholder="Search company or job title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <input
        placeholder="Search company or job title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <DashboardStats applications={applications} />
      <h2>Applications</h2>

      {editing && (
        <EditApplication
          application={editing}
          closeEdit={() => setEditing(null)}
          refresh={refreshApplications}
        />
      )}
      {loading && <p>Loading applications...</p>}
      {!loading && applications.length === 0 && <p>No applications found.</p>}
      {applications.map((app) => (
        <div key={app.id} className="application-card">
          <h3>{app.companyName}</h3>

          <p>💼 {app.jobTitle}</p>

          <p>📌 {app.jobType}</p>

          <p>
            Status:
            <span className={`status-badge ${app.status.toLowerCase()}`}>
              {app.status}
            </span>
          </p>

          <p>📅 {app.appliedDate.slice(0, 10)}</p>

          <p>📝 {app.notes}</p>

          <button onClick={() => setEditing(app)}>Edit</button>

          <button onClick={() => deleteApplication(app.id)}>Delete</button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default ApplicationList;
