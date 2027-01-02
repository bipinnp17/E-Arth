import { forgetLogin } from "./session.js";
const API_BASE = import.meta.env.DEV
  ? "http://localhost:5000/api"
  : "https://e-arth-backend.onrender.com/api";

const statsElements = {
    total: document.getElementById("stat-total"),
    pending: document.getElementById("stat-pending"),
    approved: document.getElementById("stat-approved"),
    rejected: document.getElementById("stat-rejected")
};

const pendingContainer = document.getElementById("pending-artworks");
const pendingCount = document.getElementById("pending-count");
const dashboardMessage = document.getElementById("dashboard-message");
const refreshButton = document.getElementById("refresh-button");

const logoutButton = document.getElementById("logout-button");

logoutButton.addEventListener("click", () => {
    sessionStorage.removeItem("earthToken");
    forgetLogin();
    sessionStorage.removeItem("earthUser");

    window.location.href = "index.html";
});

async function adminFetch(endpoint, options = {}) {
    const token = sessionStorage.getItem("earthToken");

    if (!token) {
        throw new Error("Please log in with your admin account.");
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers: {
            ...(options.headers || {}),
            Authorization: `Bearer ${token}`,
            ...(options.body ? { "Content-Type": "application/json" } : {})
        }
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Request failed.");
    }

    return result;
}

async function loadDashboardStats() {
    const result = await adminFetch("/artworks/admin/stats");
    const stats = result.data;

    statsElements.total.textContent = stats.total;
    statsElements.pending.textContent = stats.pending;
    statsElements.approved.textContent = stats.approved;
    statsElements.rejected.textContent = stats.rejected;
}

async function loadPendingArtworks() {
    const result = await adminFetch("/artworks/admin/pending");
    const artworks = result.data.artworks;

    pendingCount.textContent =
        `${artworks.length} ${artworks.length === 1 ? "pending item" : "pending items"}`;

    pendingContainer.replaceChildren();

    if (artworks.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-state";
        message.textContent = "No pending submissions right now.";
        pendingContainer.appendChild(message);
        return;
    }

    artworks.forEach((artwork) => {
        const card = document.createElement("article");
        card.className = "pending-card";

        const image = document.createElement("img");
        image.src = artwork.imageUrl;
        image.alt = artwork.title;
        image.loading = "lazy";
        image.onerror = () => {
            image.alt = "Artwork image could not be loaded";
            image.style.display = "none";
        };

        const details = document.createElement("div");
        details.className = "pending-card-details";

        const title = document.createElement("h3");
        title.textContent = artwork.title;

        const artist = document.createElement("p");
        artist.textContent =
            `Artist: ${artwork.artist?.username || "Unknown artist"}`;

        const category = document.createElement("p");
        category.textContent = `Category: ${artwork.category}`;

        const description = document.createElement("p");
        description.textContent =
            artwork.description || "No description provided.";

        
        const actions = document.createElement("div");
        actions.className = "artwork-actions";

        const approveButton = document.createElement("button");
        approveButton.type = "button";
        approveButton.textContent = "Approve";
        approveButton.className = "approve-button";

        const rejectButton = document.createElement("button");
        rejectButton.type = "button";
        rejectButton.textContent = "Reject";
        rejectButton.className = "reject-button";

        approveButton.addEventListener("click", () => {
            reviewArtwork(artwork._id, "approve", approveButton, rejectButton);
        });

        rejectButton.addEventListener("click", () => {
            reviewArtwork(artwork._id, "reject", approveButton, rejectButton);
        });

        actions.append(approveButton, rejectButton);
        details.append(title, artist, category, description, actions);
        card.append(image, details);
        pendingContainer.appendChild(card);

    });
}

async function loadDashboard() {
    refreshButton.disabled = true;
    dashboardMessage.textContent = "Loading dashboard...";

    try {
        await Promise.all([
            loadDashboardStats(),
            loadPendingArtworks()
        ]);

        dashboardMessage.textContent = "Dashboard updated successfully.";
    
    } catch (error) {
        console.error("Admin dashboard error:", error);

        if (error.message.toLowerCase().includes("log in")) {
            dashboardMessage.textContent =
                "Please log in first, then reopen the admin dashboard.";
        } else if (
            error.message.includes("401") ||
            error.message.toLowerCase().includes("token")
        ) {
            dashboardMessage.textContent =
                "Your session may have expired. Please log in again.";
        } else if (
            error.message.includes("403") ||
            error.message.toLowerCase().includes("admin")
        ) {
            dashboardMessage.textContent =
                "Access denied. Please use an account with admin permissions.";
        } else {
            dashboardMessage.textContent = error.message;
        }
    } finally {

        refreshButton.disabled = false;
    }
}


async function reviewArtwork(artworkId, action, approveButton, rejectButton) {
    let rejectionReason = "";

    if (action === "reject") {
        rejectionReason = prompt("Why are you rejecting this artwork?");

        if (rejectionReason === null) return;

        rejectionReason = rejectionReason.trim();

        if (!rejectionReason) {
            alert("Please enter a rejection reason.");
            return;
        }

        if (rejectionReason.length > 500) {
            alert("The rejection reason must be 500 characters or fewer.");
            return;
        }
    }

    const confirmed = confirm(
        action === "approve"
            ? "Approve this artwork?"
            : "Reject this artwork?"
    );

    if (!confirmed) return;

    approveButton.disabled = true;
    rejectButton.disabled = true;
    dashboardMessage.textContent = `${action === "approve" ? "Approving" : "Rejecting"} artwork...`;

    try {
        const endpoint = action === "approve"
            ? `/artworks/admin/${artworkId}/approve`
            : `/artworks/admin/${artworkId}/reject`;

        const options = {
            method: "PATCH"
        };

        if (action === "reject") {
            options.body = JSON.stringify({ rejectionReason });
        }

        await adminFetch(endpoint, options);

        dashboardMessage.textContent =
            `Artwork ${action === "approve" ? "approved" : "rejected"} successfully.`;

        await loadDashboard();
    } catch (error) {
        dashboardMessage.textContent = error.message;
        approveButton.disabled = false;
        rejectButton.disabled = false;
    }
}

refreshButton.addEventListener("click", loadDashboard);

loadDashboard();
