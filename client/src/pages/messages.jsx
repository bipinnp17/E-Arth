import "../features/session.js";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import "../styles/style.css";
import MessagesPage from "../components/messages/MessagesPage.jsx";

function Page() {
  return (
    <>
      <MessagesPage />
    </>
  );
}

// draw the markup first, then start the page logic
const root = createRoot(document.getElementById("root"));
flushSync(() => root.render(<Page />));
import("../features/messages.js");
