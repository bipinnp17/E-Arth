export default function SubmitArtwork() {
  return (
    <section id={"submit-artwork"} className={"submit-artowrk-section"}>
      <div className={"submit-artwork-container"}>
        <p className={"submit-artwork-container"} />
        <p className={"creativity-heading"}>
          {"SHARE YOUR CREATIVITY"}
        </p>
        <h2>
          {"Submit Your "}
          <span>
            {"Artwork"}
          </span>
        </h2>
        <p className={"submit-artwork-intro"}>
          {" Share your creations with the E-Arth community. Your artwork will be reviewed by the admin before appearing in the community collection. "}
        </p>
        <form id={"artwork-submit-form"} encType={"multipart/form-data"}>
          <div className={"form-group"}>
            <input type={"text"} id={"artwork-title"} name={"title"} minLength={"2"} maxLength={"100"} placeholder={"Enter your artwork title"} required />
          </div>
          <div className={"form-group"}>
            <label htmlFor={"artwork-category"}>
              {"Category"}
            </label>
            <select id={"artwork-category"} name={"category"} required>
              <option value={""}>
                {"Choose a category"}
              </option>
              <option value={"Anime"}>
                {"Anime"}
              </option>
              <option value={"Portrait"}>
                {"Portrait"}
              </option>
              <option value={"Digital Art"}>
                {"Digital Art"}
              </option>
              <option value={"Traditional Art"}>
                {"Traditional Art"}
              </option>
              <option value={"Character Design"}>
                {"Character Design"}
              </option>
              <option value={"Other"}>
                {"Other"}
              </option>
            </select>
          </div>
          <div className={"form-group"}>
            <label htmlFor={"artwork-description"}>
              {"Description"}
            </label>
            <textarea name={"description"} id={"artwork-description"} maxLength={"2000"} placeholder={"Tell us about your artwork..."} />
          </div>
          <div className={"form-group"}>
            <label htmlFor={"artwork-image"}>
              {"Artwork Image"}
            </label>
            <input type={"file"} name={"image"} id={"artwork-image"} accept={"image/*"} required />
          </div>
          <div id={"artwork-image-preview"} hidden>
            <img id={"artwork-preview-img"} src={""} alt={"Artwork preview"} />
          </div>
          <p id={"artwork-submit-message"} role={"status"} aria-live={"polite"} />
          <button type={"submit"} id={"artwork-submit-btn"}>
            {" Submit for Review "}
          </button>
        </form>
        <div className={"my-artworks-section"}>
          <h3>
            {"Your Submissions"}
          </h3>
          <p>
            {"Track the review status of your submitted artworks."}
          </p>
          <div id={"my-artworks-list"}>
            <p>
              {"Log in to view your submissions."}
            </p>
          </div>
        </div>
        <p />
      </div>
    </section>
  );
}
