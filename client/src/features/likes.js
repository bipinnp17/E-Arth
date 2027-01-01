import { API_BASE } from "./gallery.js";
import { openAuthModal } from "./auth.js";




//* Artwork viewer

export const artViewer = document.getElementById("art-viewer");
export const viewerImage = document.getElementById("viewer-image");
export const viewerTitle = document.getElementById("viewer-title");
export const viewerCategory = document.getElementById("viewer-category");
export const closeViewerButton = document.getElementById("close-viewer");

//likes
export const likeButton = document.getElementById("like-button");
export const likeIcon = document.getElementById("like-icon");
export const likeButtonText = document.getElementById("like-button-text");
export const likeCount = document.getElementById("like-count");
export const likeMessage = document.getElementById("like-message");

//comments
export const commentsSection = document.getElementById("comments-section");
export const commentsCount = document.getElementById("comments-count");
export const commentForm = document.getElementById("comment-form");
export const commentText = document.getElementById("comment-text");
export const commentMessage = document.getElementById("comment-message");
export const commentsList = document.getElementById("comments-list");
export const submitCommentButton = document.getElementById("submit-comment");

export let currentArtworkId = null;


export async function loadArtworkLikeStatus(artworkId) {
    if (!likeButton || !likeCount || !likeIcon || !likeButtonText) {
        return;
    }

    likeButton.disabled = true;
    likeMessage.textContent = "";

    try {
        const token = sessionStorage.getItem("earthToken");

        const response = await fetch(
            `${API_BASE}/likes/${artworkId}`,
            {
                headers: token
                    ? { Authorization: `Bearer ${token}` }
                    : {}
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Could not load likes.");
        }

        // Ignore results for a viewer that has since changed artwork.
        if (currentArtworkId !== artworkId) return;

        likeCount.textContent =
            `${result.data.likeCount} ${result.data.likeCount === 1 ? "like" : "likes"}`;

        likeButton.classList.toggle("is-liked", result.data.liked);
        likeButton.setAttribute("aria-pressed", String(result.data.liked));
        likeIcon.textContent = result.data.liked ? "♥" : "♡";
        likeButtonText.textContent = result.data.liked ? "Liked" : "Like";
    } catch (error) {
        console.error("Load artwork likes error:", error);
        if (currentArtworkId === artworkId) {
            likeMessage.textContent = "Could not load likes. Please try again.";
        }
    } finally {
        if (currentArtworkId === artworkId) {
            likeButton.disabled = false;
        }
    }
}


likeButton?.addEventListener("click", async () => {
    const artworkId = currentArtworkId;

    if (!artworkId) {
        likeMessage.textContent = "Unable to identify this artwork.";
        return;
    }

    const token = sessionStorage.getItem("earthToken");

    if (!token) {
        likeMessage.textContent = "Please log in to like artworks.";
        openAuthModal("login");
        return;
    }

    const wasLiked = likeButton.getAttribute("aria-pressed") === "true";

    likeButton.disabled = true;
    likeMessage.textContent = "";

    try {
        const response = await fetch(
            `${API_BASE}/likes/${artworkId}`,
            {
                method: wasLiked ? "DELETE" : "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Could not update like.");
        }

        if (currentArtworkId !== artworkId) return;

        likeCount.textContent =
            `${result.data.likeCount} ${result.data.likeCount === 1 ? "like" : "likes"}`;

        likeButton.classList.toggle("is-liked", result.data.liked);
        likeButton.setAttribute("aria-pressed", String(result.data.liked));
        likeIcon.textContent = result.data.liked ? "♥" : "♡";
        likeButtonText.textContent = result.data.liked ? "Liked" : "Like";
    } catch (error) {
        console.error("Update artwork like error:", error);
        if (currentArtworkId === artworkId) {
            likeMessage.textContent = error.message;
        }
    } finally {
        if (currentArtworkId === artworkId) {
            likeButton.disabled = false;
        }
    }
});
export function setCurrentArtworkId(value) { currentArtworkId = value; }
