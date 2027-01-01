import "../features/session.js";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import "../styles/style.css";
import "../styles/auth.css";
import "../styles/carousel.css";
import Header from "../components/home/Header.jsx";
import Home from "../components/home/Home.jsx";
import Community from "../components/home/Community.jsx";
import About from "../components/home/About.jsx";
import ArtistCollection from "../components/home/ArtistCollection.jsx";
import CommunityGallery from "../components/home/CommunityGallery.jsx";
import SubmitArtwork from "../components/home/SubmitArtwork.jsx";
import Projects from "../components/home/Projects.jsx";
import Contact from "../components/home/Contact.jsx";
import ArtViewer from "../components/home/ArtViewer.jsx";
import Footer from "../components/home/Footer.jsx";
import AuthModal from "../components/home/AuthModal.jsx";
import DeleteConfirmModal from "../components/home/DeleteConfirmModal.jsx";
import FloatingMessageBtn from "../components/home/FloatingMessageBtn.jsx";

function Page() {
  return (
    <>
      <Header />
      <main>
      <Home />
      <Community />
      <About />
      <ArtistCollection />
      <CommunityGallery />
      <SubmitArtwork />
      <Projects />
      <Contact />
      <ArtViewer />
      </main>
      <Footer />
      <AuthModal />
      <DeleteConfirmModal />
      <FloatingMessageBtn />
    </>
  );
}

// draw the markup first, then start the page logic
const root = createRoot(document.getElementById("root"));
flushSync(() => root.render(<Page />));
import("../features/main.js");
