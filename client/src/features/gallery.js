import { attachArtworkViewer } from "./viewer.js";


// Gallery filters and dynamic artworks
export const API_BASE = import.meta.env.DEV
  ? "http://localhost:5000/api"
  : "https://e-arth-backend.onrender.com/api";

export const galleryContainer = document.querySelector(".gallery-container");
export const filterButtons = document.querySelectorAll(".filter-btn");

export const showMoreButton = document.getElementById("show-more-artworks");

export const ARTWORKS_PER_PAGE = Infinity;
export let visibleArtworkCount = ARTWORKS_PER_PAGE;

export let artCards = Array.from(document.querySelectorAll(".gallery-container .art-card"));

export async function loadPublicArtworks() {
    if (!galleryContainer) {
        console.error("Gallery container not found.");
        return;
    }

    if (showMoreButton) showMoreButton.hidden = true;
    galleryContainer.textContent = "Loading artworks...";
    try {
        const response = await fetch(`${API_BASE}/artworks`);
        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Failed to load artworks."
            );
        }
        const artworks = result.data.artworks;
        galleryContainer.replaceChildren();
        if (artworks.length === 0) {
            galleryContainer.textContent =
            "No approved artworks yet. Be the first to share your art!";
            artCards = [];
            return;
        }

        artworks.forEach(function(artwork) {
            const card = document.createElement("article");
            card.className = "art-card";
            card.dataset.category = artwork.category || "Other";
            card.dataset.artworkId = artwork._id;

            const image = document.createElement("img");
            image.src = artwork.imageUrl;
            image.alt = artwork.title || "Artwork";
            image.loading = "lazy";

            const info = document.createElement("div");
            info.className = "art-info";

            const title = document.createElement("h3");
            title.textContent = artwork.title || "Untitled";

            const category = document.createElement("p");
            category.textContent = artwork.category || "Other";

            const artist = document.createElement("p");
            artist.className = "art-artist";
            artist.textContent =
                "By " + (artwork.artist?.username || "Unknown artist");

            info.append(title, category, artist);
            card.append(image, info);

            image.addEventListener("error", function() {
                image.alt = "Image could not be loaded";
                image.classList.add("image-load-error");
            });

            attachArtworkViewer(card);
            galleryContainer.appendChild(card);
        });

        artCards = Array.from(
            galleryContainer.querySelectorAll(".art-card")
        );
        visibleArtworkCount = ARTWORKS_PER_PAGE;

        const activeFilter = document.querySelector(".filter-btn.active");
        applyArtworkFilter(activeFilter?.dataset.filter || "all");

    } catch (error) {
        console.error("Load artworks error:", error);
        galleryContainer.textContent =
            "Could not load artworks. Check that the backend is running and try again.";
    }
}

        

export function applyArtworkFilter(selectedFilter) {
        const filter = selectedFilter
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-");

    const matchingCards = artCards.filter(function(card) {
        const category = (card.dataset.category || "Other")
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-");

        return (
            filter === "all" ||
            (filter === "traditional" && 
                (category === "traditional-art" || category === "traditional-drawings")) || 
            (filter === "digital" &&
                (category === "digital-art" ||
                    category === "digital-illustrations")) ||
            category === filter
        ) ;
    });

    artCards.forEach(function(card) {
        card.hidden = true;
    });

    matchingCards
    .slice(0, visibleArtworkCount)
    .forEach(function(card) {
        card.hidden = false;
    });

    if (showMoreButton) {
    showMoreButton.hidden =
        matchingCards.length <= ARTWORKS_PER_PAGE;

        showMoreButton.textContent = 
            visibleArtworkCount >= matchingCards.length
                ? "Show Less"
                : "Show More";
    }
}

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedFilter = button.dataset.filter;

        visibleArtworkCount = ARTWORKS_PER_PAGE;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        applyArtworkFilter(selectedFilter);
    });
});
showMoreButton?.addEventListener("click", function() {
    const activeFilter = document.querySelector(".filter-btn.active");
    const selectedFilter = activeFilter?.dataset.filter || "all";

    const filter = selectedFilter
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-");

    const matchingCount = artCards.filter(function(card) {
        const category = (card.dataset.category || "Other")
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-");

        return (
            filter === "all" ||
            (filter === "traditional" &&
                (category === "traditional-art" ||
                 category === "traditional-drawings")) ||
            (filter === "digital" &&
                (category === "digital-art" ||
                 category === "digital-illustrations")) ||
            category === filter
        );
    }).length;

    if (visibleArtworkCount >= matchingCount) {
        visibleArtworkCount = ARTWORKS_PER_PAGE;
    } else {
        visibleArtworkCount = Math.min(
            visibleArtworkCount + ARTWORKS_PER_PAGE,
            matchingCount
        );
    }

    applyArtworkFilter(selectedFilter);
});
