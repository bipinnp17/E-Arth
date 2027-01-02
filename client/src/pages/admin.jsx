import "../features/session.js";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import "../styles/admin.css";
import AdminHeader from "../components/admin/AdminHeader.jsx";
import AdminContainer from "../components/admin/AdminContainer.jsx";
import AdminFooter from "../components/admin/AdminFooter.jsx";

function Page() {
  return (
    <>
      <AdminHeader />
      <AdminContainer />
      <AdminFooter />
    </>
  );
}


const API_BASE = import.meta.env.DEV
  ? "http://localhost:5000/api"
  : "https://e-arth-backend.onrender.com/api";

const root = createRoot(document.getElementById("root"));

function Notice({ title, text }) {
  return (
    <div
      role="alert"
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 20,
      }}
    >
      
      <div
        style={{
          position: "fixed",
          inset: -8,
          zIndex: -1,
          filter: "blur(3px)",
          background:
            'linear-gradient(rgba(0,0,0,0.65), rgba(7,6,11,0.75)), url("/images/backgrounds/background.webp") center top / cover no-repeat',
        }}
      />
      
      <div
        style={{
          width: "100%",
          maxWidth: 850,
          padding: 22,
          textAlign: "center",
          color: "#fff",
          border: "1px solid #facc15",
          borderRadius: 16,
          background: "rgba(21,18,31,0.559)",
          backdropFilter: "blur(10px)",
        }}
      >
        <p
          style={{
            color: "#f7b160",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: 2,
          }}
        >
          THE E-ARTH COMMUNITY CHECKPOINT
        </p>
        <h1
          style={{
            fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
            margin: "10px 0",
            color: "#bc96ee",
          }}
        >
          {title}
        </h1>
        {text && <p>{text}</p>}
        <a
          href="index.html"
          style={{ display: "inline-block", marginTop: 16, color: "#eed179" }}
        >
          Back to home
        </a>
      </div>
    </div>
  );
}

// the server decides who is an admin,editing browser storage is not enough
async function openDashboard() {
  root.render(<Notice title="Checking access..." />);
  const token = sessionStorage.getItem("earthToken");
  try {
    if (!token) throw new Error("no login");
    const response = await fetch(`${API_BASE}/artworks/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error("refused");
  } catch {
    root.render(
      <Notice
        title="Request failed. You are not admin!"
        text="Log in with an admin account and try again."
      />,
    );
    return;
  }
  flushSync(() => root.render(<Page />));
  import("../features/admin.js");
}

openDashboard();
