export default function AdminContainer() {
  return (
    <main className={"admin-container"}>
      <section className={"dashboard-heading"}>
        <div>
          <p className={"eyebrow"}>
            {"CONTROL CENTER"}
          </p>
          <h1>
            {"Admin Dashboard"}
          </h1>
          <p className={"subtitle"}>
            {" Manage community artwork and review submissions. "}
          </p>
        </div>
        <button id={"refresh-button"} className={"secondary-button"} type={"button"}>
          {" Refresh data "}
        </button>
      </section>
      <p id={"dashboard-message"} role={"status"} aria-live={"polite"} />
      <section className={"stats-grid"} aria-label={"Artwork statistics"}>
        <article className={"stat-card"}>
          <span className={"stat-label"}>
            {"Total Artworks"}
          </span>
          <strong id={"stat-total"}>
            {"—"}
          </strong>
          <span className={"stat-detail"}>
            {"Community submissions"}
          </span>
        </article>
        <article className={"stat-card pending-stat"}>
          <span className={"stat-label"}>
            {"Pending Review"}
          </span>
          <strong id={"stat-pending"}>
            {"—"}
          </strong>
          <span className={"stat-detail"}>
            {"Awaiting moderation"}
          </span>
        </article>
        <article className={"stat-card approved-stat"}>
          <span className={"stat-label"}>
            {"Approved"}
          </span>
          <strong id={"stat-approved"}>
            {"—"}
          </strong>
          <span className={"stat-detail"}>
            {"Published artworks"}
          </span>
        </article>
        <article className={"stat-card rejected-stat"}>
          <span className={"stat-label"}>
            {"Rejected"}
          </span>
          <strong id={"stat-rejected"}>
            {"—"}
          </strong>
          <span className={"stat-detail"}>
            {"Not approved"}
          </span>
        </article>
      </section>
      <section className={"submissions-section"}>
        <div className={"section-heading"}>
          <div>
            <p className={"eyebrow"}>
              {"COMMUNITY"}
            </p>
            <h2>
              {"Pending Submissions"}
            </h2>
          </div>
          <span id={"pending-count"} className={"count-badge"}>
            {"0 pending"}
          </span>
        </div>
        <div id={"pending-artworks"} className={"pending-artworks"}>
          <p className={"empty-state"}>
            {"Loading submissions..."}
          </p>
        </div>
      </section>
    </main>
  );
}
