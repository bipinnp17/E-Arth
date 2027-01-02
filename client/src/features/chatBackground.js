// add your own pictures here for conv bg: ["name", "path"]
const BACKGROUNDS = [
  ["None", ""],
  ["Option 1", "/images/backgrounds/background.webp"],
  ["Option 2", "/images/artworks/1.webp"],
  ["Option 3", "/images/artworks/2.webp"],
  ["New Year", "/images/artworks/new-year.webp"],
  ["Option 4", "/images/artworks/25.webp"],
  ["Option 5", "/images/messageimg/p1.avif"],
  ["Option 6", "/images/messageimg/p2.avif"],
  ["Option 7", "/images/messageimg/p3.avif"],
  ["Option 8", "/images/messageimg/p4.avif"],
  ["Option 9", "/images/messageimg/p5.avif"],
  ["Option 10", "/images/messageimg/p7.avif"],
];

const panel = document.querySelector(".chat-panel");

const style = document.createElement("style");
style.textContent = `
  .chat-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; position: relative; }
  .chat-header h2 { min-width: 0; overflow-wrap: anywhere; }
  .bg-toggle { position: relative; top: -4px; width: 40px; height: 36px; padding: 0; display: grid; place-items: center; line-height: 1; font-size: 1.3rem; color: #e5c36f; background: none; border: 1px solid #62460e; border-radius: 8px; cursor: pointer; }
  .bg-menu { position: absolute; top: 100%; right: 0; z-index: 5; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
    width: min(270px, 100%); padding: 10px; background: #160b2e; border: 1px solid #a855f7; border-radius: 12px; }
  .bg-menu[hidden] { display: none; }
  .bg-menu button { height: 64px; display: flex; align-items: end; justify-content: center; padding: 4px; color: #fff; font-size: 0.7rem;
    text-shadow: 0 1px 3px #000; background: #2e1065 center / cover; border: 2px solid transparent; border-radius: 8px; cursor: pointer; }
  .bg-menu button[aria-pressed="true"] { border-color: #facc15; }
`;
document.head.append(style);

function apply(url) {
  panel.style.background = url
    ? `linear-gradient(rgba(10,6,20,0.65), rgba(10,6,20,0.65)), url("${url}") center / cover no-repeat`
    : "";
}

function addMenu() {
  const header = panel.querySelector(".chat-header");
  if (!header || header.querySelector(".bg-toggle")) return;

  const toggle = Object.assign(document.createElement("button"), {
    type: "button",
    className: "bg-toggle",
    textContent: "☰",
  });
  toggle.setAttribute("aria-label", "Change chat background");
  const menu = Object.assign(document.createElement("div"), {
    className: "bg-menu",
    hidden: true,
  });

  for (const [name, url] of BACKGROUNDS) {
    const option = Object.assign(document.createElement("button"), {
      type: "button",
      textContent: name,
    });
    if (url) option.style.backgroundImage = `url("${url}")`;
    option.setAttribute(
      "aria-pressed",
      url === (localStorage.getItem("earthChatBg") || ""),
    );
    option.addEventListener("click", () => {
      localStorage.setItem("earthChatBg", url);
      apply(url);
      menu
        .querySelectorAll("button")
        .forEach((b) => b.setAttribute("aria-pressed", b === option));
      menu.hidden = true;
    });
    menu.append(option);
  }

  toggle.addEventListener("click", () => {
    menu.hidden = !menu.hidden;
  });
  header.append(toggle, menu);
  apply(localStorage.getItem("earthChatBg"));
}

// the panel is rebuilt each time a conversation opens
new MutationObserver(addMenu).observe(panel, { childList: true });
addMenu();
