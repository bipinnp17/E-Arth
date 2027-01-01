export default function CommunityGallery() {
  return (
    <section id={"artist-collection"}>
      <h2>
        {"THE E-ARTH COMMUNITY COLLECTION"}
      </h2>
      <p className={"gallery-intro"}>
        {" Discover artwork from our community. "}
      </p>
      <div className={"gallery-filters"}>
        <button className={"filter-btn active"} data-filter={"all"}>
          {"All"}
        </button>
        <button className={"filter-btn"} data-filter={"traditional"}>
          {"Traditional"}
        </button>
        <button className={"filter-btn"} data-filter={"digital"}>
          {"Digital"}
        </button>
        <button className={"filter-btn"} data-filter={"anime"}>
          {"Anime"}
        </button>
        <button className={"filter-btn"} data-filter={"portrait"}>
          {"Portrait"}
        </button>
        <button className={"filter-btn"} data-filter={"character-design"}>
          {"Character Design"}
        </button>
        <button className={"filter-btn"} data-filter={"other"}>
          {"Other"}
        </button>
      </div>
      <div className={"gallery-container"} />
      <div className={"gallery-load-more"}>
        <button id={"show-more-artworks"} type={"button"} hidden>
          {" Show More "}
        </button>
      </div>
    </section>
  );
}
