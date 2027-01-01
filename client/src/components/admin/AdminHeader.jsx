export default function AdminHeader() {
  return (
    <header className={"admin-header"}>
      <a href={"index.html"} className={"admin-logo"}>
        <span>
          {"E"}
        </span>
        {"-Arth "}
      </a>
      <div className={"admin-header-right"}>
        <span id={"admin-username"}>
          {"Administrator"}
        </span>
        <button id={"logout-button"} className={"logout-button"} type={"button"}>
          {" Log out "}
        </button>
      </div>
    </header>
  );
}
