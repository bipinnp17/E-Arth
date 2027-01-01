import { API_BASE } from "./gallery.js";


export async function loadUnreadMessageCount() {
    const badge = document.getElementById("message-notification-badge");
    const token = sessionStorage.getItem("earthToken"); 

    if (!badge || !token) {
        if (badge) {
            badge.style.display = "none";

        }
        return;

    }

    try {
        const response = await fetch(
            `${API_BASE}/messages/unread-count`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Could not load unread count.");

        }

        const unreadCount = result.unreadCount;

        if (unreadCount > 0) {
            badge.textContent = unreadCount > 99 ? "99+" : unreadCount;
            badge.style.display = "flex";
        } else {
            badge.style.display = "none";
        }
    } catch (error) {
        console.error("Unread message count error:", error);

    }
    
}
