export default function Header() {
  return (
    <header>
      <nav className={"navbar"}>
        <a href={"#home"} className={"logo"}>
          <img src={"/images/brand/logo-earth.webp"} alt={"My Art Logo"} />
          <h3>
            <span>
              {"E"}
            </span>
            {"-ARTH"}
          </h3>
        </a>
        <button className={"menu-toggle"} id={"menu-toggle"} aria-label={"Open navigation menu"} aria-expanded={"false"} aria-controls={"nav-links"} type={"button"}>
          {" ☰ "}
        </button>
        <ul className={"nav-links"} id={"nav-links"}>
          <li>
            <a href={"#home"}>
              {"Home"}
            </a>
          </li>
          <li>
            <a href={"#about"}>
              {"About"}
            </a>
          </li>
          <li>
            <a href={"#artist-collection"}>
              {"Gallery"}
            </a>
          </li>
          <li>
            <a href={"#submit-artwork"}>
              {"Submit Artwork"}
            </a>
          </li>
          <li>
            <a href={"#projects"}>
              {"Projects"}
            </a>
          </li>
          <li>
            <a href={"#contact"}>
              {"Contact"}
            </a>
          </li>
          <li className={"auth-nav-item"}>
            <button type={"button"} id={"login-btn"} className={"auth-btn login-btn"}>
              {" Login "}
            </button>
          </li>
          <li className={"admin-dashboard-button"} id={"admin-dashboard-item"} hidden>
            <a href={"admin.html"} className={"auth-btn dashboard-btn"}>
              {" Dashboard "}
            </a>
          </li>
          <li className={"auth-nav-item"}>
            <button type={"button"} id={"signup-btn"} className={"auth-btn signup-btn"}>
              {" Sign Up "}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
