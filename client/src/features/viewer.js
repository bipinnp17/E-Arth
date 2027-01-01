import { currentArtworkId, setCurrentArtworkId, loadArtworkLikeStatus, viewerImage, viewerTitle, viewerCategory, artViewer, closeViewerButton } from "./likes.js";
import { loadArtworkComments } from "./comments.js";

export let previouslyFocusedElement = null;


export function openArtworkViewer(card){

    const image = card.querySelector("img");
    const title = card.querySelector("h3");
    const category = card.querySelector(".art-info p");

    if(!image || !title || !category){
        return;
    }
    setCurrentArtworkId(card.dataset.artworkId);

    if (currentArtworkId) {
        loadArtworkComments(currentArtworkId);
        loadArtworkLikeStatus(currentArtworkId);
    }
    previouslyFocusedElement = document.activeElement;
    viewerImage.src = image.src;
    viewerImage.alt = image.alt;

    viewerTitle.textContent = title.textContent;
    viewerCategory.textContent = category.textContent;

    artViewer.hidden = false;
    artViewer.setAttribute("aria-hidden", "false");

    document.body.classList.add("viewer-open");
    closeViewerButton.focus();

}


export function closeArtworkViewer() {
 
    if (previouslyFocusedElement) {
        previouslyFocusedElement.focus();
    }

    artViewer.setAttribute("aria-hidden", "true");
    artViewer.hidden = true;

    document.body.classList.remove("viewer-open");
    viewerImage.src = "";

    previouslyFocusedElement = null;
}


//open viewer when an artwork is clicked

export function attachArtworkViewer(card) {
    const image = card.querySelector("img");

    if (!image) {
        return;
    }

    image.addEventListener("click", function() {
        openArtworkViewer(card);
    });
}
//attach viewer events to existing arwork cards
document.querySelectorAll(
    ".gallery-container .art-card, .artist-gallery-container .art-card"
).forEach(function(card) {
    attachArtworkViewer(card);

});

//close button
closeViewerButton.addEventListener("click", closeArtworkViewer);

//close when clicking the dark background
artViewer.addEventListener("click", function(event){
    if(event.target=== artViewer){
        closeArtworkViewer();
    }
});

//keyboard support
document.addEventListener("keydown", function(event){
    if(artViewer.hidden){
        return;
    }
    if(event.key === "Escape"){
        closeArtworkViewer();

    }
});
