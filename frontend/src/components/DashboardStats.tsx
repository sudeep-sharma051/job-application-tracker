type Application = {
  id: string;

  companyName: string;

  jobTitle: string;

  jobType: string;

  status: string;

  appliedDate: string;

  notes?: string;
};

type Props = {
  applications: Application[];
};

function DashboardStats({ applications }: Props) {
  const total = applications.length;

  const applied = applications.filter((app) => app.status === "Applied").length;

  const interviewing = applications.filter(
    (app) => app.status === "Interviewing",
  ).length;

  const offers = applications.filter((app) => app.status === "Offer").length;

  return (
    <div className="stats-container">
      <div className="stat-card">
        <h3>Total</h3>

        <p>{total}</p>
      </div>

      <div className="stat-card">
        <h3>Applied</h3>

        <p>{applied}</p>
      </div>

      <div className="stat-card">
        <h3>Interviewing</h3>

        <p>{interviewing}</p>
      </div>

      <div className="stat-card">
        <h3>Offers</h3>

        <p>{offers}</p>
      </div>
    </div>
  );
}

export default DashboardStats;
