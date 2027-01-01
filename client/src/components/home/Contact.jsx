export default function Contact() {
  return (
    <section id={"contact"} className={"contact-section"}>
      <div className={"contact-container"}>
        <p className={"section-label"}>
          {"LET'S CONNECT"}
        </p>
        <h2>
          {"Have an Idea? "}
          <span>
            {"Let's Create!"}
          </span>
        </h2>
        <p className={"contact-description"}>
          {" (Interested in any commissions, or a collaboration? I'd love to hear from you!) "}
        </p>
        <a href={"mailto:nathbipin302@gmail.com"} className={"btn contact-btn"}>
          {" ✉ Email Me ➔ "}
        </a>
        <div className={"social-links"}>
          <a href={"https://www.instagram.com/bipin_np17/"} className={"social-link instagram"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Visit my Instagram"}>
            <i className={"fa-brands fa-instagram"} />
            <span>
              {"Instagram"}
            </span>
          </a>
          <a href={"https://x.com/bipin_np17/"} className={"social-link twitter"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Visit my X profile"}>
            <i className={"fa-brands fa-x-twitter"} />
            <span>
              {"Twitter/X"}
            </span>
          </a>
          <a href={"https://github.com/bipinnp17/"} className={"social-link github"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Visit my GitHub"}>
            <i className={"fa-brands fa-github"} />
            <span>
              {"GitHub"}
            </span>
          </a>
          <a href={"https://www.youtube.com/@bipin_np17"} className={"social-link youtube"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Visit my YouTube channel"}>
            <i className={"fa-brands fa-youtube"}>
              <span>
                {"YouTube"}
              </span>
            </i>
          </a>
        </div>
      </div>
    </section>
  );
}
