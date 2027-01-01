export default function ArtViewer() {
  return (
    <div id={"art-viewer"} className={"art-viewer"} role={"dialog"} aria-modal={"true"} aria-label={"Artwork viewer"} aria-hidden={"true"} hidden>
      <button id={"close-viewer"} className={"close-viewer"} type={"button"} aria-label={"Close artwork viewer"}>
        {" × "}
      </button>
      <div className={"viewer-content"}>
        <img id={"viewer-image"} src={""} alt={""} />
        <h2 id={"viewer-title"} />
        <p id={"viewer-category"} />
        <div className={"artwork-likes"} id={"artwork-likes"}>
          <button type={"button"} id={"like-button"} className={"like-button"} aria-pressed={"false"} aria-label={"Like this artwork"}>
            <span id={"like-icon"} aria-hidden={"true"}>
              {"♡"}
            </span>
            <span id={"like-button-text"}>
              {"Like"}
            </span>
          </button>
          <span id={"like-count"} aria-live={"polite"}>
            {"0 likes"}
          </span>
          <p id={"like-message"} role={"status"} aria-live={"polite"} />
        </div>
        <section className={"comments-section"} id={"comments-section"}>
          <h3>
            {"Comments"}
          </h3>
          <p id={"comments-count"}>
            {"0 comments"}
          </p>
          <form id={"comment-form"}>
            <label htmlFor={"comment-text"}>
              {"Share your thoughts"}
            </label>
            <textarea name={"comment"} id={"comment-text"} placeholder={"Write a comment about this artwork..."} maxLength={"1000"} required />
            <button type={"submit"} id={"submit-comment"}>
              {" Post Comment "}
            </button>
          </form>
          <p id={"comment-message"} role={"status"} aria-live={"polite"} />
          <div id={"comments-list"}>
            <p>
              {"Comments will appear here."}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
