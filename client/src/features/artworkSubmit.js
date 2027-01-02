import { clearedAt } from "./clearSubmissions.js";
import { openAuthModal } from "./auth.js";
import { API_BASE } from "./gallery.js";


//earth artworks submission part

export const artworkSubmitForm = document.getElementById("artwork-submit-form");
export const artworkImageInput = document.getElementById("artwork-image");
export const artworkImagePreview = document.getElementById("artwork-image-preview");
export const artworkPreviewImg = document.getElementById("artwork-preview-img");
export const artworkSubmitMessage = document.getElementById("artwork-submit-message");
export const artworkSubmitButton = document.getElementById("artwork-submit-btn");
export const myArtworksList = document.getElementById("my-artworks-list");

artworkImageInput?.addEventListener("change", function () {
    const file = artworkImageInput.files[0];

    if (!file){
        artworkPreviewImg.removeAttribute("src");
        artworkImagePreview.hidden = true;
        return;
    }

    if (!file.type.startsWith("image/")) {
        artworkImageInput.value = "";
        artworkSubmitMessage.style.color = "#fca5a5";
        artworkSubmitMessage.textContent = "Please select a valid image file.";
        artworkImagePreview.hidden = true;
        return;
    }
    artworkSubmitMessage.textContent = "";
    
    artworkPreviewImg.src = URL.createObjectURL(file);
    artworkImagePreview.hidden = false;
});

//upload the image and create the artwork submission

artworkSubmitForm?.addEventListener("submit", async function (event) {
    event.preventDefault();
    const token = sessionStorage.getItem("earthToken");

    if (!token) {
        artworkSubmitMessage.style.color = "#fca5a5";
        artworkSubmitMessage.textContent = "Please log in before submitting your artwork.";

        openAuthModal("login");

    return;
    }

    const title = document.getElementById("artwork-title").value.trim();
    const category = document.getElementById("artwork-category").value;
    const description = document.getElementById("artwork-description").value.trim();
    const imageFile = artworkImageInput.files[0];

    if (!title || !category || !imageFile) {
        artworkSubmitMessage.style.color = "#fca5a5";
        artworkSubmitMessage.textContent = "Please enter a title, choose a category, and select an image.";
        return;
    }

    artworkSubmitButton.disabled = true;
    artworkSubmitButton.textContent = "Uploading artwork...";
    artworkSubmitMessage.style.color = "";
    artworkSubmitMessage.textContent = "";

    try {

        //upload image to backend
        const imageFormData = new FormData();
        imageFormData.append("image", imageFile);

        const uploadResponse = await fetch(
            `${API_BASE}/artworks/upload`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: imageFormData
            }
        );

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadResult.success) {
            throw new Error(
                uploadResult.message || "Image upload failed."
            );
        }

        const uploadedImage = uploadResult.data;
        const imageUrl = uploadedImage?.imageUrl;
        const imagePublicId = uploadedImage?.publicId;
        if (!imageUrl) {
            throw new Error(
                "Image uploaded, but the image URL was missing from the server response."
            );
        }

        artworkSubmitButton.textContent = "Submitting for review...";

        const submissionResponse = await fetch(
            `${API_BASE}/artworks`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization:`Bearer ${token}`
                },
                body: JSON.stringify({
                    title,
                    description,
                    category,
                    imageUrl,
                    imagePublicId
                })
            }
        );
        const submissionResult = await submissionResponse.json();

        if (!submissionResponse.ok || !submissionResult.success) {
            throw new Error(
                submissionResult.message || "Artwork submission failed."
            );
        }

        artworkSubmitMessage.style.color = "#86efac";
        artworkSubmitMessage.textContent = "Artwork submitted successfully! It is now awaiting admin review.";

        artworkSubmitForm.reset();
        artworkPreviewImg.removeAttribute("src");
        artworkImagePreview.hidden = true;

        await loadMyArtworks();
    } catch (error) {
        console.error("Artwork submission error:", error);

        artworkSubmitMessage.style.color = "#fca5a5";
        artworkSubmitMessage.textContent = error.message || "Something went wrong. Please try again.";
    } finally {
        artworkSubmitButton.disabled = false;
        artworkSubmitButton.textContent = "Submit for Review";
    }
});

export async function loadMyArtworks() {
    if (!myArtworksList) return;
    const token = sessionStorage.getItem("earthToken");

    if(!token) {
        myArtworksList.textContent = "Log in to view your submissions.";
        return;
    }

    myArtworksList.textContent = "Loading your submissions...";

    try {
        const response = await fetch(
            `${API_BASE}/artworks/my`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Could not load your submissions."
            );
        }
        const artworks = (result.data.artworks || [])
            .filter((artwork) => new Date(artwork.createdAt).getTime() > clearedAt());
        myArtworksList.replaceChildren();

        if (artworks.length === 0) {
            myArtworksList.textContent = "You haven't submitted any artwork yet.";
            return;
        }

        artworks.forEach(function (artwork) {
            const item = document.createElement("article");
            item.className = "my-artwork-item";

            const title = document.createElement("h4");
            title.textContent = artwork.title;

            const status = document.createElement("p");
            status.className = `artwork-status status-${artwork.status}`;
            status.textContent = `Status: ${artwork.status || "pending"}`;

            item.append(title, status);

            if (artwork.status === "rejected" && artwork.rejectionReason) {
                const reason = document.createElement("p");
                reason.className = "artwork-rejection-reason";
                reason.textContent = `Reason: ${artwork.rejectionReason}`;
                item.appendChild(reason);
            }
            myArtworksList.appendChild(item);
        });
    } catch (error) {
        console.error("Load my artworks error:", error);
        myArtworksList.textContent = "Could not load your submissions. Please try again.";
    }
}
