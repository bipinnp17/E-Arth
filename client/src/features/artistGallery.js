



export const artistGallery = document.querySelector(".artist-gallery-container");
export const artistShowMoreButton = document.getElementById("artist-show-more");

export const ARTIST_ARTWORKS_PER_PAGE = Infinity;
export let artistVisibleArtworkCount = ARTIST_ARTWORKS_PER_PAGE;



export const artistFilterButtons = document.querySelectorAll(".artist-filter-btn");

export let activeArtistFilter = "all";

export function updateArtistGallery() {
    if (!artistGallery || !artistShowMoreButton) return;

    const artistCards = Array.from(
        artistGallery.querySelectorAll(".art-card")
    );

    const matchingCards = artistCards.filter(function(card) {
        const category = (card.dataset.category || "Other")
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-");

        const filter = activeArtistFilter
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-");

        return (
            filter === "all" ||
            (filter === "traditional" &&
                ["traditional-art", "traditional-drawings"].includes(category)) ||
            (filter === "digital" &&
                ["digital-art", "digital-illustrations"].includes(category)) ||
            category === filter
        );
    });

    artistCards.forEach(function(card) {
        card.hidden = true;
    });

    matchingCards
        .slice(0, artistVisibleArtworkCount)
        .forEach(function(card) {
            card.hidden = false;
        });

    artistShowMoreButton.hidden =
        matchingCards.length <= ARTIST_ARTWORKS_PER_PAGE;

    artistShowMoreButton.textContent =
        artistVisibleArtworkCount >= matchingCards.length
            ? "Show Less"
            : "Show More";
}

artistFilterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        activeArtistFilter = button.dataset.filter || "all";
        artistVisibleArtworkCount = ARTIST_ARTWORKS_PER_PAGE;

        artistFilterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        updateArtistGallery();
    });
});




artistShowMoreButton?.addEventListener("click", function() {
    const artistCards = Array.from(
        artistGallery.querySelectorAll(".art-card")
    );

    const matchingCards = artistCards.filter(function(card) {
        const category = (card.dataset.category || "Other")
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-");

        const filter = activeArtistFilter
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-");

        return (
            filter === "all" ||
            (filter === "traditional" &&
                ["traditional-art", "traditional-drawings"].includes(category)) ||
            (filter === "digital" &&
                ["digital-art", "digital-illustrations"].includes(category)) ||
            category === filter
        );
    });

    if (artistVisibleArtworkCount >= matchingCards.length) {
        artistVisibleArtworkCount = ARTIST_ARTWORKS_PER_PAGE;
    } else {
        artistVisibleArtworkCount += ARTIST_ARTWORKS_PER_PAGE;
    }

    updateArtistGallery();
});
