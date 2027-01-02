import { watchConversation } from "./chatExtras.js";
import "./chatBackground.js";

const token = sessionStorage.getItem("earthToken");
const currentUser = JSON.parse(sessionStorage.getItem("earthUser"));

if (!token || !currentUser) {
  window.location.href = "index.html";
}
const SERVER = import.meta.env.DEV ? "http://localhost:5000" : "https://e-arth-backend.onrender.com";
const API_URL = `${SERVER}/api`;
const socket = io(SERVER, {
    auth: {
        token: token
    }
});
socket.on("connect", () => {
    console.log("Connected to Socket.IO:", socket.id);
});

socket.on("connect_error", (error) => {
    console.error("Socket connection error:", error.message);

});

socket.on("newMessage", (message) => {
    console.log("NEW REAL-TIME MESSAGE:", message);
    // update the conversation preview
    const conversationItem = document.querySelector(
        `[data-conversation-id="${message.conversation}"]`
    );

    const preview = conversationItem?.querySelector("p");

    if (preview) {
        preview.textContent = message.text;
    }
    if (String(message.conversation) !== String(activeConversationId)) {
        conversationItem?.classList.add("unread");
    }

    // display the message only if its conversation is currently open
    if (String(message.conversation) !== String(activeConversationId)) {
        return;
    }

    const messageList = document.getElementById("messages-list");

    if (!messageList) return;

    const messageElement = document.createElement("div");
    messageElement.className = "message-item received";
    
    const messageText = document.createElement("p");
    messageText.textContent = message.text;

    const messageTime = document.createElement("span");
    messageTime.className = "message-time";
    messageTime.textContent = formatMessageTime(message.createdAt);

    messageElement.appendChild(messageText);
    messageElement.appendChild(messageTime);

    messageList.appendChild(messageElement);
    messageList.scrollTop = messageList.scrollHeight;
});
let activeConversationId = null;
function formatMessageTime(date) {
    return new Date(date).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}
async function loadConversations() {
  try {
    const response = await fetch(`${API_URL}/messages/conversations`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const result = await response.json();

    console.log("API RESULT:", result);
    console.log("CURRENT USER:", currentUser);
    console.log(
      "CONVERSATION LIST:",
      document.getElementById("conversation-list"),
    );

    const conversationsList = document.getElementById("conversation-list");

    conversationsList.innerHTML = "";

    if (result.success) {

      let conversations = [];
        conversations = result.conversations;
        conversations.forEach((conversation) => {
        const otherUser = conversation.participants.find(
          (participant) => String(participant._id) !== String(currentUser.id),
        );

        if (!otherUser) return;

        const conversationItem = document.createElement("div");
        conversationItem.className = "conversation-item";

        const username = document.createElement("h3");
        username.textContent = otherUser.username;

        const lastMessage = document.createElement("p");
        lastMessage.textContent = conversation.lastMessage
          ? conversation.lastMessage.text
          : "No message yet";

        conversationItem.dataset.conversationId = conversation._id;
        const last = conversation.lastMessage;
        const myId = String(currentUser.id);
        if (last && String(last.sender) !== myId && !last.readBy?.some((id) => String(id) === myId)) {
            conversationItem.classList.add("unread");
        }
        conversationItem.addEventListener("click", () => {
            document.querySelectorAll(".conversation-item").forEach((item) => {
                item.classList.remove("active");

            });
            conversationItem.classList.add("active");
            conversationItem.classList.remove("unread");
          openConversation(conversation._id, otherUser);
        });

        conversationItem.appendChild(username);
        conversationItem.appendChild(lastMessage);

        conversationsList.appendChild(conversationItem);
      });

      const params = new URLSearchParams(window.location.search);
      const selectedConversationId = params.get("conversation");

      if (selectedConversationId) {
        const selectedConversation = conversations.find(
          (conversation) => String(conversation._id) === String(selectedConversationId)
        );

        if (selectedConversation) {
          const otherUser = selectedConversation.participants.find(
            (participant) => String(participant._id) !== String(currentUser.id)
          );

          if (otherUser) {
            openConversation(selectedConversation._id, otherUser);

            const conversationItem = document.querySelector(
              `[data-conversation-id = "${selectedConversationId}"]`
            );
            conversationItem?.classList.add("active");

          }
        }
      }
    }
  } catch (error) {
    console.error("Error loading conversations:", error);
  }
}

async function openConversation(conversationId, otherUser) {
    activeConversationId = conversationId;
  const chatPanel = document.querySelector(".chat-panel");

  chatPanel.innerHTML = `
        <div class="chat-header">
            <h2></h2>
        </div>

        <div id="messages-list"></div>

        <form id="message-form" class="message-form" autocomplete="off">
        <input
        type="text"
        id="message-input"
        placeholder="Write a message..."
        maxlength="2000"
        autocomplete="off"
        name="chat-message"
        required
        >

        <button type="submit">Send</button>
    </form>
    `;

    chatPanel.querySelector(".chat-header h2").textContent = otherUser.username;

  try {
    const response = await fetch(`${API_URL}/messages/${conversationId}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const result = await response.json();

    console.log("FULL HISTORY RESPONSE:", result);

    if (result.success) {
        console.log("MESSAGE HISTORY:", result.messages);
      const messageList = document.getElementById("messages-list");

      result.messages.forEach((message) => {
        const messageElement = document.createElement("div");
        messageElement.className =
          String(message.sender?._id || message.sender) === String(currentUser.id)
            ? "message-item sent"
            : "message-item received";

        const messageText = document.createElement("p");
        messageText.textContent = message.text;

        const messageTime = document.createElement("span");
        messageTime.className = "message-time";
        messageTime.textContent = formatMessageTime(message.createdAt);

        messageElement.appendChild(messageText);
        messageElement.appendChild(messageTime);

        messageList.appendChild(messageElement);

        messageList.scrollTop = messageList.scrollHeight;

      });
    }

    watchConversation(conversationId, result.unreadIds);
    const messageForm = document.getElementById("message-form");

    messageForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const messageInput = document.getElementById("message-input");
      const messageText = messageInput.value.trim();

      if (!messageText) return;

      try {
        const response = await fetch(`${API_URL}/messages/${conversationId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            text: messageText,
          }),
        });

        const result = await response.json();

        console.log("SEND MESSAGE RESULT:", result);

        if (result.success) {
            const messageList = document.getElementById("messages-list");

            const messageElement = document.createElement("div");
            messageElement.className = "message-item sent";
            const messageText = document.createElement("p");
            messageText.textContent = result.newMessage.text;

            const messageTime = document.createElement("span");
            messageTime.className = "message-time";
            messageTime.textContent = formatMessageTime(result.newMessage.createdAt);

            messageElement.appendChild(messageText);
            messageElement.appendChild(messageTime);

            messageList.appendChild(messageElement);
            messageList.scrollTop = messageList.scrollHeight;
            const conversationItem = document.querySelector(
    `[data-conversation-id="${conversationId}"]`
);

const preview = conversationItem?.querySelector("p");

if (preview) {
    preview.textContent = result.newMessage.text;
}

            messageInput.value = "";
        }
      } catch (error) {
        console.error("Error sending message:", error);
      }

      console.log("Message to send:", messageText);
    });
  } catch (error) {
    console.error("Error loading message:", error);
  }
}
loadConversations();
