export default function Home() {
  return (
    <section id={"home"} className={"hero"}>
      <div className={"hero-content"}>
        <div className={"logo-container"}>
          <img src={"/images/brand/earth-large.webp"} alt={"E-Arth logo"} 
          
          />
        
        </div>
        <h1>
          {" \"Earth Without "}
          <span className={"highlight"}>
            {"Art"}
          </span>
          {" Is Just Eh.\" "}
        </h1>
        <div className={"star-divider"}>
          <span />
          <div className={"star"}>
            {"𖤓"}
          </div>
          <span />
        </div>
        <p className={"greeting"}>
          {"Hello, it's Bipin!"}
        </p>
        <p className={"hero-badge"}>
          {" ❋ Potential Designer & Developer (for now) ❋ "}
        </p>
        
        <div className={"hero-stats"}>
          <div>
            <h3>
              {"Artwork"}
            </h3>
            <p>
              {"Traditional & Digital"}
            </p>
          </div>
          <div>
            <h3>
              {"Product Design"}
            </h3>
            <p>
              {"UI/UX"}
            </p>
          </div>
          <div>
            <h3>
              {"Web Development"}
            </h3>
            <p>
              {"Full Stack"}
            </p>
          </div>
          
        </div>
        <div className={"hero-btns"}>
          
          <a href={"#about"} className={"btn btn-secondary"}>
            {" About Me "}
          </a>
        </div>
      </div>
    </section>
  );
}
