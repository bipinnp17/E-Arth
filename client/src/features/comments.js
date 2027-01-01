import { commentsList, commentsCount, commentMessage, currentArtworkId, commentForm, commentText, submitCommentButton } from "./likes.js";
import { API_BASE } from "./gallery.js";
import { showDeleteConfirmation } from "./deleteConfirm.js";
import { openAuthModal } from "./auth.js";




export async function loadArtworkComments(artworkId) {
    commentsList.replaceChildren();
    commentsCount.textContent = "Loading comments...";
    commentMessage.textContent = "";

    try {
        const response = await fetch(
            `${API_BASE}/comments/${artworkId}`
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Could not load comments."
            );
        }

        const comments = result.data.comments;

        commentsCount.textContent =
            `${comments.length} comment${comments.length === 1 ? "" : "s"}`;

        if (comments.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "No comments yet. Be the first!";
            commentsList.appendChild(emptyMessage);
            return;
        }

        comments.forEach(function(comment) {
            const commentItem = document.createElement("div");
            commentItem.className = "comment-item";

            const username = document.createElement("span");
            username.className = "comment-username";
            username.textContent = comment.user.username;

            const date = document.createElement("span");
            date.className = "comment-date";
            date.textContent = new Date(
                comment.createdAt
            ).toLocaleDateString();

            const header = document.createElement("div");
            header.className = "comment-header";
            header.append(username, date);

            const text = document.createElement("p");
            text.className = "comment-text";
            text.textContent = comment.text;

            const storedUser = sessionStorage.getItem("earthUser");
            const token = sessionStorage.getItem("earthToken");

            let loggedInUser = null;

            try {
                loggedInUser = storedUser ? JSON.parse(storedUser) : null;

            } catch (error) {
                console.error("Invalid stored user:", error);
            }

            const commentUserId = String(
                comment.user?._id || comment.user?.id || ""
            );

            const loggedInUserId = String(
                loggedInUser?.id ||loggedInUser?._id ||""
            );
            //only show delete for the owner bipin
            if (
                token &&
                loggedInUserId &&
                commentUserId === loggedInUserId
            ) {
                const deleteButton = document.createElement("button");
                deleteButton.type = "button";
                deleteButton.className = "delete-comment-btn";
                deleteButton.textContent = "Delete";

                deleteButton.addEventListener("click", () => {
                    showDeleteConfirmation(
                        comment._id,
                        artworkId,
                        deleteButton
                    );
                });
                header.appendChild(deleteButton);

            }
            commentItem.append(header, text);
            commentsList.appendChild(commentItem);

        });
    } catch (error) {
        console.error("Load comments error:", error);

        commentsCount.textContent = "Comments unavailable";

        const errorMessage = document.createElement("p");
        errorMessage.textContent =
            "Could not load comments. Please try again.";
        commentsList.appendChild(errorMessage);
    }
}

//delete art comment

export async function deleteArtworkComment(commentId, artworkId, button) {
    const token = sessionStorage.getItem("earthToken");

    if (!token) {
        openAuthModal("login");
        return;
    }
    button.disabled = true;
    button.textContent = "Deleting...";

    try {
        const response  = await fetch(
            `${API_BASE}/comments/${commentId}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const result = await response.json().catch(() => null);

        if (!response.ok || (result && result.success === false)) {
            throw new Error(
                result?.message || "Could not delete comment."
            );
        }

        if (currentArtworkId === artworkId) {
            await loadArtworkComments(artworkId);
        }
    } catch (error) {
        console.error("Delete comment error:", error);
        commentMessage.style.color = "#fca5a5";
        commentMessage.textContent = error.message;

        button.disabled = false;
        button.textContent = "Delete";
    }
    
}

//submit artwork comments
commentForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const token = sessionStorage.getItem("earthToken");
    const text = commentText.value.trim();

    commentMessage.textContent = "";

    if (!token) {
        commentMessage.textContent = 
            "Please log in to post a comment.";
        openAuthModal("login");
        return;
    }
    if (!currentArtworkId) {
        commentMessage.textContent = 
        "Unable to identify this artwork.";
        return;
    }

    //validate
    if (!text) {
        commentMessage.textContent = 
        "Please write a comment first.";
        return;
    }
    if (text.length > 1000) {
        commentMessage.textContent = 
        "Comments cannot exceed 1000 characters.";
        return;
    }

    submitCommentButton.disabled = true;
    submitCommentButton.textContent = "Posting...";

    try {
        const response = await fetch(
            `${API_BASE}/comments/${currentArtworkId}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ text })
            }
        );
        const result = await response.json();

        if (!response.ok || !result.success){
            throw new Error(
                result.message || "Failed to post comment."
            );
        }
        //clearing the input after successfull commment folk
        commentText.value = "";

        commentMessage.style.color = "#86efac";
        commentMessage.textContent = 
        "Comment posted successfully!";
        await loadArtworkComments(currentArtworkId);

    } catch (error) {
        commentMessage.style.color = "#fca5a5"
        commentMessage.textContent = error.message;

    } finally {
        submitCommentButton.disabled = false;
        submitCommentButton.textContent= "Post Comment";
    }
     
});
