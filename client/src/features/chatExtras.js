const API = import.meta.env.DEV
  ? "http://localhost:5000/api"
  : "https://e-arth-backend.onrender.com/api";

let timer;
let lastDrawn = "";
let unread = new Set();

const style = document.createElement("style");
style.textContent = `
  .date-divider { align-self: center; width: fit-content; margin: 14px auto; padding: 4px 14px; border-radius: 999px;
    background: rgba(21,18,31,0.8); border-top: 1px solid rgba(218,169,75,0.45); color: #ffffff; font-size: 0.72rem; }
  .date-divider b { color: #facc15; font-weight: 800; }
  .seen-label { align-self: flex-end; margin: 2px 4px 0 auto; width: fit-content; color: #c4b5d8; font-size: 0.7rem; }
`;
document.head.append(style);

const make = (tag, className, text) =>
  Object.assign(document.createElement(tag), { className, textContent: text });

function dayLabel(date) {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.toDateString() === new Date().toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString([], {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function draw(list, messages) {
  const myId = String(JSON.parse(sessionStorage.getItem("earthUser")).id);
  const senderId = (m) => String(m.sender?._id || m.sender);
  const nearBottom =
    list.scrollHeight - list.scrollTop - list.clientHeight < 80;
  const firstDraw = !list.dataset.drawn;

  let previousDay = "";
  let divider;
  const nodes = [];
  for (const message of messages) {
    const date = new Date(message.createdAt);
    if (date.toDateString() !== previousDay) {
      previousDay = date.toDateString();
      divider = make("div", "date-divider", dayLabel(date));
      nodes.push(divider);
    }
    // mark the day that holds messages you had not read
    if (unread.has(message._id) && !divider.querySelector("b")) {
      divider.append(make("b", "", " · New"));
    }
    const item = make(
      "div",
      `message-item ${senderId(message) === myId ? "sent" : "received"}`,
      "",
    );
    item.append(
      make("p", "", message.text),
      make(
        "span",
        "message-time",
        date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      ),
    );
    nodes.push(item);
  }

  const last = messages.at(-1);
  if (
    last &&
    senderId(last) === myId &&
    last.readBy?.some((id) => String(id) !== myId)
  ) {
    nodes.push(make("div", "seen-label", "Seen"));
  }

  list.replaceChildren(...nodes);
  list.dataset.drawn = "yes";
  if (nearBottom || firstDraw) list.scrollTop = list.scrollHeight;
}

export function watchConversation(conversationId, unreadIds = []) {
  unread = new Set(unreadIds);
  clearInterval(timer);
  lastDrawn = "";
  const list = document.getElementById("messages-list");

  async function refresh() {

    if (document.hidden || !list.isConnected) return;
    try {
      const response = await fetch(`${API}/messages/${conversationId}`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("earthToken")}`,
        },
      });
      const result = await response.json();
      if (!result.success || !list.isConnected) return;
      const messages = [...result.messages].sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
      );
      const snapshot =
        JSON.stringify(messages.map((m) => [m._id, m.readBy])) +
        new Date().toDateString();
      
      const added =
        list.querySelectorAll(".message-item").length !== messages.length;
      if (snapshot !== lastDrawn || added) draw(list, messages);
      lastDrawn = snapshot;
    } catch (error) {
      console.error("Refresh conversation error:", error);
    }
  }
  refresh();
  timer = setInterval(refresh, 3000);
}
