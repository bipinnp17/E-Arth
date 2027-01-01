export default function About() {
  return (
    <section id={"about"} className={"about-section"}>
      <div className={"about-container"}>
        <div className={"about-image"}>
          <img src={"/images/brand/personal-pfp.webp"} alt={"Featured artwork by the artist"} loading={"lazy"} />
        </div>
        <div className={"about-content"}>
          <p className={"section-label"}>
            {"GET TO KNOW ME"}
          </p>
          <h2>
            {"About "}
            <span>
              {"Me"}
            </span>
          </h2>
          <h3>
            {"Creative Designer & Developer"}
          </h3>
          <p>
            Some of my drawings are just drawings. Others have a story to tell.
            I’m an artist who loves bringing ideas to life, both on paper and on screen.
          </p>
          <p>
            The spark came from Mr. ONE and Mr. Yusuke Murata, whose work inspires
            me to keep picking up the pencil and getting better.
          </p>
          <p>
            But the world is changing, and I want to grow with it. That means mastering
            digital art alongside traditional art. As a BSc. CSIT student, I’m bringing
            my art and code together to create experiences people will remember. My goal?
            To become a skilled Product Designer and Web Developer.
          </p>
          <p>
            This portfolio is the first website I’ve ever built. I wrote the code myself
            with AI guidance and learned a lot along the way. It’s only the beginning:
            I have more ideas to add here, and more projects to build which you will be
            able to explore in project section soon!
          </p>
          
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a href="#artist-collection" className="btn about-btn">
              View My Artworks
            </a>
            <a href="#projects" className="btn about-btn">
              View My Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
