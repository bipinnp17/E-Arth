// Hides the cards under "Your Submissions". Nothing is deleted.
import { loadMyArtworks } from "./artworkSubmit.js";

const list = document.getElementById("my-artworks-list");

const key = () => `earthClearedAt_${JSON.parse(sessionStorage.getItem("earthUser") || "null")?.id}`;
export const clearedAt = () => Number(localStorage.getItem(key()) || 0);

const button = Object.assign(document.createElement("button"), {
  type: "button",
  textContent: "Clear Submission List",
  hidden: true,
});
button.style.cssText = "margin-top:20px;padding:12px 22px;border:1px solid #facc15;border-radius:10px;background: #220b34;color: #ffffffa2;font-weight:700;cursor:pointer";
list.after(button);

const update = () => { button.hidden = !list.querySelector("h4"); };
new MutationObserver(update).observe(list, { childList: true });
update();

button.addEventListener("click", () => {
  localStorage.setItem(key(), Date.now());
  loadMyArtworks();
});

// reload the submissions as soon as someone logs in or out
let lastToken = sessionStorage.getItem("earthToken");

setInterval(() => {
  const token = sessionStorage.getItem("earthToken");
  if (token === lastToken) return;
  lastToken = token;
  loadMyArtworks();
}, 300);