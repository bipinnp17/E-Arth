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

// draw the markup first, then start the page logic
const root = createRoot(document.getElementById("root"));
flushSync(() => root.render(<Page />));
import("../features/admin.js");
