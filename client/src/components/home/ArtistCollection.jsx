export default function ArtistCollection() {
  return (
    <section id={"artist-collection"}>
      <h2>
        {"THE ARTIST'S COLLECTION"}
      </h2>
      <p className={"gallery-intro"}>
        {" My personal collection of illustrations, sketches, and creative expressions. "}
      </p>
      <div className={"artist-gallery-filters"}>
        <button className={"artist-filter-btn active"} data-filter={"all"}>
          {"All"}
        </button>
        <button className={"artist-filter-btn"} data-filter={"traditional"}>
          {"Traditional"}
        </button>
        <button className={"artist-filter-btn"} data-filter={"digital"}>
          {"Digital"}
        </button>
        <button className={"artist-filter-btn"} data-filter={"anime"}>
          {"Anime"}
        </button>
        <button className={"artist-filter-btn"} data-filter={"portrait"}>
          {"Portrait"}
        </button>
        <button className={"artist-filter-btn"} data-filter={"character-design"}>
          {"Character Design"}
        </button>
        <button className={"artist-filter-btn"} data-filter={"other"}>
          {"Other"}
        </button>
      </div>
      <div className={"artist-gallery-container"}>
        <article className={"art-card"} data-category={"Digital Art"} data-artwork-id={"6ae4d239a1e183a314276063"}>
          <img src={"/images/artworks/1.webp"} alt={"Digital Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Mountains Sketch"}
            </h3>
            <p>
              {"Digital Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Digital Art"} data-artwork-id={"6ae5e10f269fecc9187f420b"}>
          <img src={"/images/artworks/2.webp"} alt={"Digital Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Everest Sketch"}
            </h3>
            {" "}
            <p>
              {"Digital Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e1f5269fecc9187f420d"}>
          <img src={"/images/artworks/3.webp"} alt={"Digital Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Saitama & Amai Mask"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e2bf269fecc9187f420e"}>
          <img src={"/images/artworks/4.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Muscles Sketch"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e340269fecc9187f420f"}>
          <img src={"/images/artworks/5.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Bloodlusted Saitama"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e4b6269fecc9187f4212"}>
          <img src={"/images/artworks/7.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Amai Mask Sketch"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e588269fecc9187f4213"}>
          <img src={"/images/artworks/8.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Saitama Sketch"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e628269fecc9187f4214"}>
          <img src={"/images/artworks/9.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Mob Psycho 100"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e6c2269fecc9187f4215"}>
          <img src={"/images/artworks/10.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Hulk Sketch"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e713269fecc9187f4216"}>
          <img src={"/images/artworks/11.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Job Hunter Garou"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e772269fecc9187f4217"}>
          <img src={"/images/artworks/12.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Frieren The Mage"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e825269fecc9187f4218"}>
          <img src={"/images/artworks/13.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Saitama & the Cat"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e8ad269fecc9187f4219"}>
          <img src={"/images/artworks/14.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"The Smoldering Fist Of Justice"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e91b269fecc9187f421a"}>
          <img src={"/images/artworks/15.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Garou vs Bang"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5e9d4269fecc9187f421b"}>
          <img src={"/images/artworks/16.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Umbrella Girl"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Digital Art"} data-artwork-id={"6ae5eaa9269fecc9187f421d"}>
          <img src={"/images/artworks/18.webp"} alt={"Digital Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Butterfly "}
            </h3>
            <p>
              {"Digital Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5ede1269fecc9187f421e"}>
          <img src={"/images/artworks/19.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Saraswati Mata Sketch"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Digital Art"} data-artwork-id={"6ae5eeb5269fecc9187f421f"}>
          <img src={"/images/brand/personal-pfp.webp"} alt={"Digital Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Personal Profile Picture"}
            </h3>
            <p>
              {"Digital Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5ef6e269fecc9187f4220"}>
          <img src={"/images/artworks/21.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Garou Skull Pose"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5f03c269fecc9187f4221"}>
          <img src={"/images/artworks/22.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Atomic Samurai Vs Flashy Flash & Sonic"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae5f09c269fecc9187f4222"}>
          <img src={"/images/artworks/24.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Charanko Sketch"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Digital Art"} data-artwork-id={"6ae8017cc27e657bc2044e3c"}>
          <img src={"/images/artworks/25.webp"} alt={"Digital Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Sunset/Moonset Artwork"}
            </h3>
            <p>
              {"Digital Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Digital Art"} data-artwork-id={"6ae80256c27e657bc2044e3d"}>
          <img src={"/images/artworks/26.webp"} alt={"Digital Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Steve & the Fruit"}
            </h3>
            <p>
              {"Digital Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Digital Art"} data-artwork-id={"6ae80484c27e657bc2044e40"}>
          <img src={"/images/artworks/new-year.webp"} alt={"Digital Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"TerraCR7 New Year Illustration"}
            </h3>
            <p>
              {"Digital Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Traditional Art"} data-artwork-id={"6ae802f7c27e657bc2044e3e"}>
          <img src={"/images/artworks/27.webp"} alt={"Traditional Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Monster Garou Sketch"}
            </h3>
            <p>
              {"Traditional Art"}
            </p>
          </div>
        </article>
        <article className={"art-card"} data-category={"Digital Art"} data-artwork-id={"6ae803c4c27e657bc2044e3f"}>
          <img src={"/images/artworks/28.webp"} alt={"Digital Artwork"} loading={"lazy"} />
          <div className={"art-info"}>
            <h3>
              {"Monster Garou Colored"}
            </h3>
            <p>
              {"Digital Art"}
            </p>
          </div>
        </article>
      </div>
      <div className={"artist-gallery-load-more"}>
        <button id={"artist-show-more"} type={"button"} hidden>
          {" Show More "}
        </button>
      </div>
    </section>
  );
}
