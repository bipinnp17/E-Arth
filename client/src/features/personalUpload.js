// Admin-only "Post to My Gallery" button, and loading of the artworks posted with it.
import { API_BASE } from "./gallery.js";
import { attachArtworkViewer } from "./viewer.js";
import { artistGallery, updateArtistGallery } from "./artistGallery.js";

const form = document.getElementById("artwork-submit-form");
const submit = document.getElementById("artwork-submit-btn");
const message = document.getElementById("artwork-submit-message");

const button = document.createElement("button");
button.type = "button";
button.className = submit.className;
button.textContent = "Post to My Gallery";
button.id = "post-gallery-btn";

// both buttons share a row; for everyone else the row has no effect
const row = document.createElement("div");
submit.before(row);
row.append(submit, button);

const style = document.createElement("style");
style.textContent = `
  #post-gallery-btn { padding: 15px 20px; color: #fff; background: linear-gradient(135deg, #903aed, #9321b6);
    border: 1px solid rgba(253, 235, 181, 0.35); border-radius: 11px; font: inherit; font-size: 1rem;
    font-weight: 700; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s; }
  #post-gallery-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(171, 58, 237, 0.3); }
  #post-gallery-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
`;
document.head.append(style);

// show it only to a logged-in admin, checking often so login and logout apply at once
function updateVisibility() {
  let user = null;
  try { user = JSON.parse(sessionStorage.getItem("earthUser")); } catch { /* not logged in */ }
  const isAdmin = user?.role === "admin" && Boolean(sessionStorage.getItem("earthToken"));
  button.hidden = !isAdmin;
  row.style.cssText = isAdmin
    ? "grid-column:1/-1;display:flex;flex-wrap:wrap;gap:16px"
    : "display:contents";
  submit.style.flex = button.style.flex = "1 1 220px";
}
setInterval(updateVisibility, 300);
updateVisibility();

function addCard(artwork) {
  const card = document.createElement("article");
  card.className = "art-card";
  card.dataset.category = artwork.category;
  card.dataset.artworkId = artwork._id;
  const image = Object.assign(document.createElement("img"), { src: artwork.imageUrl, alt: artwork.title, loading: "lazy" });
  const info = Object.assign(document.createElement("div"), { className: "art-info" });
  info.append(
    Object.assign(document.createElement("h3"), { textContent: artwork.title }),
    Object.assign(document.createElement("p"), { textContent: artwork.category })
  );
  card.append(image, info);
  attachArtworkViewer(card);
  artistGallery.append(card);
  updateArtistGallery();
}

async function request(path, options) {
  const response = await fetch(`${API_BASE}/artworks${path}`, options);
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.message || "Request failed.");
  return result.data;
}

button.addEventListener("click", async () => {
  if (!form.reportValidity()) return;
  const title = document.getElementById("artwork-title").value.trim();
  const category = document.getElementById("artwork-category").value;
  const description = document.getElementById("artwork-description").value.trim();
  const file = document.getElementById("artwork-image").files[0];
  if (!title || !category || !file) {
    message.textContent = "Please enter a title, choose a category, and select an image.";
    return;
  }

  const Authorization = `Bearer ${sessionStorage.getItem("earthToken")}`;
  button.disabled = true;
  message.textContent = "Posting...";
  try {
    const body = new FormData();
    body.append("image", file);
    const { imageUrl, publicId } = await request("/upload", { method: "POST", headers: { Authorization }, body });
    const { artwork } = await request("/personal", {
      method: "POST",
      headers: { Authorization, "Content-Type": "application/json" },
      body: JSON.stringify({ title, category, description, imageUrl, imagePublicId: publicId }),
    });
    addCard(artwork);
    form.reset();
    document.getElementById("artwork-image-preview").hidden = true;
    message.textContent = "Posted to your gallery!";
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

request("/personal")
  .then(({ artworks }) => artworks.forEach(addCard))
  .catch((error) => console.error("Load personal artworks error:", error));