import { deleteArtworkComment } from "./comments.js";


//delete confirmation

export const deleteConfirmModal = document.getElementById("delete-confirm-modal");

export const cancelDeleteBtn = document.getElementById("cancel-delete-btn");

export const confirmDeleteBtn = document.getElementById("confirm-delete-btn");

export let pendingDelete = null;

export function showDeleteConfirmation(commentId, artworkId, button) {
    pendingDelete = { commentId, artworkId, button };

    deleteConfirmModal.hidden = false;
    confirmDeleteBtn.focus();
}

export function closeDeleteConfirmation() {
    deleteConfirmModal.hidden = true;

    if (pendingDelete?.button) {
        pendingDelete.button.focus();
    }

    pendingDelete = null;

}

cancelDeleteBtn.addEventListener("click", closeDeleteConfirmation);

deleteConfirmModal.addEventListener("click", (event) => {
    if (event.target == deleteConfirmModal) {
        closeDeleteConfirmation();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !deleteConfirmModal.hidden) {
        closeDeleteConfirmation();
    }
});

confirmDeleteBtn.addEventListener("click", async () => {
    if (!pendingDelete) return;

    const { commentId, artworkId, button} = pendingDelete;

    closeDeleteConfirmation();

    await deleteArtworkComment(commentId, artworkId, button);
});
