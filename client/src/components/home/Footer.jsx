export default function Footer() {
  return (
    <footer className={"footer"}>
      <div className={"footer-container"}>
        <a href={"#home"} className={"footer-logo"}>
          {"E"}
          <span>
            {"-Arth."}
          </span>
        </a>
        <p className={"footer-text"}>
          {" Creating art, one stroke at a time. "}
        </p>
        <div className={"footer-links"}>
          <a href={"#home"}>
            {"Home"}
          </a>
          <a href={"#about"}>
            {"About"}
          </a>
          <a href={"#artist-collection"}>
            {"Gallery"}
          </a>
          <a href={"#projects"}>
            {"Projects"}
          </a>
          <a href={"#contact"}>
            {"Contact"}
          </a>
        </div>
        <div className={"footer-divider"} />
        <p className={"copyright"}>
          {" © "}
          <span id={"current-year"} />
          {" E-ARTH. All rights reserved. "}
        </p>
      </div>
    </footer>
  );
}
