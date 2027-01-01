export default function Community() {
  return (
    <section id={"community"} className={"community-section"}>
      <div className={"community-container"}>
        <div className={"community-header"}>
          <div>
            <p className={"section-label"}>
              {"THE E-ARTH COMMUNITY"}
            </p>
            <h2>
              {"Community "}
              <span>
                {"Members"}
              </span>
            </h2>
          </div>
          <div className={"member-count"}>
            <span id={"community-member-count"}>
              {"0"}
            </span>
            <span>
              {"Members"}
            </span>
          </div>
        </div>
        <div id={"community-member-list"} className={"community-member-list"} aria-live={"polite"}>
          <p className={"comminity-message"}>
            {"Loading community members..."}
          </p>
        </div>
      </div>
    </section>
  );
}
