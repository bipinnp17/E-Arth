

// Gallery filters and dynamic artworks
const API_BASE = "https://e-arth-backend.onrender.com/api";

const galleryContainer = document.querySelector(".gallery-container");
const filterButtons = document.querySelectorAll(".filter-btn");

const showMoreButton = document.getElementById("show-more-artworks");

const ARTWORKS_PER_PAGE = 10;
let visibleArtworkCount = ARTWORKS_PER_PAGE;

let artCards = Array.from(document.querySelectorAll(".gallery-container .art-card"));

async function loadPublicArtworks() {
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

loadPublicArtworks();


const artistGallery = document.querySelector(".artist-gallery-container");
const artistShowMoreButton = document.getElementById("artist-show-more");

const ARTIST_ARTWORKS_PER_PAGE = 10;
let artistVisibleArtworkCount = ARTIST_ARTWORKS_PER_PAGE;



const artistFilterButtons = document.querySelectorAll(".artist-filter-btn");

let activeArtistFilter = "all";

function updateArtistGallery() {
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


updateArtistGallery();

        

function applyArtworkFilter(selectedFilter) {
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



//* Artwork viewer

const artViewer = document.getElementById("art-viewer");
const viewerImage = document.getElementById("viewer-image");
const viewerTitle = document.getElementById("viewer-title");
const viewerCategory = document.getElementById("viewer-category");
const closeViewerButton = document.getElementById("close-viewer");

//likes
const likeButton = document.getElementById("like-button");
const likeIcon = document.getElementById("like-icon");
const likeButtonText = document.getElementById("like-button-text");
const likeCount = document.getElementById("like-count");
const likeMessage = document.getElementById("like-message");

//comments
const commentsSection = document.getElementById("comments-section");
const commentsCount = document.getElementById("comments-count");
const commentForm = document.getElementById("comment-form");
const commentText = document.getElementById("comment-text");
const commentMessage = document.getElementById("comment-message");
const commentsList = document.getElementById("comments-list");
const submitCommentButton = document.getElementById("submit-comment");

let currentArtworkId = null;


async function loadArtworkLikeStatus(artworkId) {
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



async function loadArtworkComments(artworkId) {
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
let previouslyFocusedElement = null;

//delete art comment

async function deleteArtworkComment(commentId, artworkId, button) {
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


function openArtworkViewer(card){

    const image = card.querySelector("img");
    const title = card.querySelector("h3");
    const category = card.querySelector(".art-info p");

    if(!image || !title || !category){
        return;
    }
    currentArtworkId = card.dataset.artworkId;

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


function closeArtworkViewer() {
 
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

function attachArtworkViewer(card) {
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

//* responsive navigation menu

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

console.log("Menu button:", menuToggle);
console.log("Navigation links", navLinks);

//open and close the menu

menuToggle.addEventListener("click", function(){
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

//close the menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach(function(link){
    link.addEventListener("click", function(){
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
    });

});

//close the menu when pressing Escape
document.addEventListener("keydown", function(event){
    if(event.key==="Escape"){
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent= "☰";

    }
});

/*auto year change*/

const yearElement =  document.getElementById("current-year");

if (yearElement){
    yearElement.textContent = new Date().getFullYear();
}


/* ==============================
   E-Arth Authentication (too long to type, so pasting ><)
============================== */

const authModal = document.getElementById("auth-modal");
const loginBtn = document.getElementById("login-btn");
const signupBtn = document.getElementById("signup-btn");
const closeAuthBtn = document.getElementById("close-auth");

const authForm = document.getElementById("auth-form");
const authTitle = document.getElementById("auth-title");
const authDescription = document.getElementById("auth-description");
const usernameGroup = document.getElementById("username-group");
const authUsername = document.getElementById("auth-username");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const authMessage = document.getElementById("auth-message");
const otpGroup = document.getElementById("otp-group");
const authOTP = document.getElementById("auth-otp");
const verifyOTPBtn = document.getElementById("verify-otp-btn");
const resendOTPBtn = document.getElementById("resend-otp-btn");

const authSubmit = document.getElementById("auth-submit");
const authSwitch = document.querySelector(".auth-switch");
const authSwitchText = document.getElementById("auth-switch-text");
const authSwitchBtn = document.getElementById("auth-switch-btn");

const authPasswordGroup = authPassword.closest("div");

let authMode = "login";
let isVerifyingOTP = false;
let pendingVerificationEmail = "";
let previousAuthFocus = null;

function openAuthModal(mode = "login") {
    if (!authModal) return;

    previousAuthFocus = document.activeElement;
    authModal.hidden = false;
    authModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("auth-modal-open");

    setAuthMode(mode);

    setTimeout(() => {
        (mode === "signup" ? authUsername : authEmail)?.focus();
    }, 0);
}

function closeAuthModal() {
    if (!authModal) return;

    authModal.hidden = true;
    authModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("auth-modal-open");

    previousAuthFocus?.focus();
}

function setAuthMode(mode) {
    authMode = mode;

    if (!authForm) return;

    authForm.reset();
    authMessage.textContent = "";
    isVerifyingOTP = false;
    pendingVerificationEmail = "";
    otpGroup.hidden = true;
    authOTP.value = "";
    authOTP.required = false;

    authEmail.disabled = false;
    authPasswordGroup.hidden = false;
    authPassword.required = true;

    authSubmit.hidden = false;
    authSwitch.hidden = false;


    authUsername.required = mode === "signup";
    usernameGroup.hidden = mode !== "signup";

    authTitle.textContent =
        mode === "signup" ? "Create Your E-Arth Account" : "Welcome to E-Arth";

    authDescription.textContent =
        mode === "signup"
            ? "Create an account to join the art community."
            : "Log in to share your thoughts on artworks.";

    authSubmit.textContent = mode === "signup" ? "Create Account" : "Login";

    authPassword.autocomplete =
        mode === "signup" ? "new-password" : "current-password";

    authSwitchText.textContent =
        mode === "signup" ? "Already have an account?" : "Don't have an account?";

    authSwitchBtn.textContent =
        mode === "signup" ? "Login" : "Sign Up";
}

loginBtn?.addEventListener("click", () => openAuthModal("login"));
signupBtn?.addEventListener("click", () => openAuthModal("signup"));

closeAuthBtn?.addEventListener("click", closeAuthModal);

authSwitchBtn?.addEventListener("click", () => {
    setAuthMode(authMode === "login" ? "signup" : "login");
});

authModal?.addEventListener("click", (event) => {
    if (event.target === authModal) {
        closeAuthModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && authModal && !authModal.hidden) {
        closeAuthModal();
    }
});

authForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    authMessage.textContent = "";

    const email = authEmail.value.trim();
    const password = authPassword.value;

    const payload = {
        email,
        password
    };

    if (authMode === "signup") {
        payload.username = authUsername.value.trim();
    }

    const endpoint =
        authMode === "signup"
            ? `${API_BASE}/auth/register`
            : `${API_BASE}/auth/login`;

    authSubmit.disabled = true;
    authSubmit.textContent =
        authMode === "signup" ? "Creating Account..." : "Logging In...";

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Authentication failed.");
        }

        if (authMode === "signup") {
            isVerifyingOTP = true;
            pendingVerificationEmail = email;

            authTitle.textContent = "Verify Your Email";
            authDescription.textContent =
                `We sent a 6-digit verification code to ${email}`;
            
            authEmail.disabled = true;

            usernameGroup.hidden = true;
            authPasswordGroup.hidden = true;
            authPassword.required = false;

            otpGroup.hidden = false;
            authOTP.required = true;
            authOTP.value = "";

            authSubmit.hidden = true;
            authSwitch.hidden = true;

            authMessage.style.color = "#86efac";
            authMessage.textContent =
                "Verification code sent! Please check your email.";
            
            authOTP.focus();
            return;
        }

        // Save the login session for this browser.
        sessionStorage.setItem("earthToken", result.data.token);
        sessionStorage.setItem(
            "earthUser",
            JSON.stringify(result.data.user)
        );
        loadUnreadMessageCount();

        authMessage.style.color = "#86efac";
        authMessage.textContent = "Login successful!";

        closeAuthModal();

        updateAuthNavbar();
        loadCommunityMembers();
        console.log("Logged in successfully.");

    } catch (error) {
        authMessage.style.color = "#fca5a5";
        authMessage.textContent =
            error.message || "Unable to connect to the server.";
    } finally {
        authSubmit.disabled = false;
        authSubmit.textContent =
            authMode === "signup" ? "Create Account" : "Login";
    }
});

verifyOTPBtn?.addEventListener("click", async () => {
    const otp = authOTP.value.trim();

    if (!/^\d{6}$/.test(otp)) {
        authMessage.style.color = "#fca5a5";
        authMessage.textContent = "Please enter a valid 6-digit code.";
        return;
    }

    verifyOTPBtn.disabled = true;
    verifyOTPBtn.textContent = "Verifying...";

    try {
        const response = await fetch(`${API_BASE}/auth/verify-otp`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: pendingVerificationEmail,
                otp
            })
        });

        const result = await response.json();
        
        if (!response.ok || !result.success) {
            throw new Error(result.message || "OTP verification failed.");
        }

        const verifiedEmail = pendingVerificationEmail;

        authMessage.style.color = "#86efac";
        authMessage.textContent = "Email verified successfully! You can now log in.";

        setAuthMode("login");
        authEmail.value = verifiedEmail;
        
        authMessage.style.color = "#86efac";
        authMessage.textContent = "Email verified successfully! Please log in.";

    } catch (error) {
        authMessage.style.color = "#fca5a5";
        authMessage.textContent =
            error.message || "Unable to verify OTP.";
    } finally {
        verifyOTPBtn.disabled = false;
        verifyOTPBtn.textContent = "Verify Email";

    }
});

resendOTPBtn?.addEventListener("click", async () => {
    if (!pendingVerificationEmail) {
        authMessage.style.color = "#fca5a5";
        authMessage.textContent = "No pending email verification found.";
        return;
    }

    resendOTPBtn.disabled = true;
    resendOTPBtn.textContent = "Sending...";

    try {
        const response = await fetch(`${API_BASE}/auth/resend-otp`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: pendingVerificationEmail
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Unable to resend OTP.");
        }

        authMessage.style.color = "#86efac";
        authMessage.textContent =
            result.message || "A new OTP has been sent to your email.";

        authOTP.value = "";
        authOTP.focus();

    } catch (error) {
        authMessage.style.color = "#fca5a5";
        authMessage.textContent =
            error.message || "Unable to resend OTP.";

    } finally {
        resendOTPBtn.disabled = false;
        resendOTPBtn.textContent = "Resend OTP";
    }
});
//update authentication navbar*/

function updateAuthNavbar() {
    const adminDashboardItem = document.getElementById("admin-dashboard-item");
    const authItems = document.querySelectorAll(".auth-nav-item");

    const loginItem = authItems[0];
    const signupItem = authItems[1];

    if (!loginItem || !signupItem) return;

    const storedUser = sessionStorage.getItem("earthUser");

    
    if (!storedUser) {
        loginItem.innerHTML = `
            <button type="button" id="login-btn"
                class="auth-btn login-btn">Login</button>
        `;

        signupItem.innerHTML = `
            <button type="button" id="signup-btn"
                class="auth-btn signup-btn">Sign Up</button>
        `;

        loginItem.querySelector("#login-btn")
            .addEventListener("click", () => openAuthModal("login"));

        signupItem.querySelector("#signup-btn")
            .addEventListener("click", () => openAuthModal("signup"));

        if (adminDashboardItem) {
            adminDashboardItem.hidden = true;
        }

        return;
    }

    let user;

    try {
        user = JSON.parse(storedUser);

        if (adminDashboardItem) {
        adminDashboardItem.hidden = user.role !== "admin" || !sessionStorage.getItem("earthToken");
        }
    } catch (error) {
        sessionStorage.removeItem("earthUser");
        sessionStorage.removeItem("earthToken");
        updateAuthNavbar();
        return;
    }

    loginItem.innerHTML = "";

    const usernameLabel = document.createElement("span");
    usernameLabel.className = "navbar-username";
    usernameLabel.textContent = `Hi, ${user.username || "Artist"}`;
    loginItem.appendChild(usernameLabel);


    signupItem.innerHTML = `
        <button type="button"
            class="auth-btn logout-btn">Logout</button>
    `;

    signupItem.querySelector(".logout-btn")
        .addEventListener("click", () => {
            sessionStorage.removeItem("earthToken");
            sessionStorage.removeItem("earthUser");
            loadCommunityMembers();

            const badge = document.getElementById("message-notification-badge");

            if (badge) {
                badge.style.display = "none";

            }

            updateAuthNavbar();
            console.log("Logged out successfully.");
        });
}
updateAuthNavbar();
loadUnreadMessageCount();
loadCommunityMembers();

//delete confirmation

const deleteConfirmModal = document.getElementById("delete-confirm-modal");

const cancelDeleteBtn = document.getElementById("cancel-delete-btn");

const confirmDeleteBtn = document.getElementById("confirm-delete-btn");

let pendingDelete = null;

function showDeleteConfirmation(commentId, artworkId, button) {
    pendingDelete = { commentId, artworkId, button };

    deleteConfirmModal.hidden = false;
    confirmDeleteBtn.focus();
}

function closeDeleteConfirmation() {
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

//earth artworks submission part

const artworkSubmitForm = document.getElementById("artwork-submit-form");
const artworkImageInput = document.getElementById("artwork-image");
const artworkImagePreview = document.getElementById("artwork-image-preview");
const artworkPreviewImg = document.getElementById("artwork-preview-img");
const artworkSubmitMessage = document.getElementById("artwork-submit-message");
const artworkSubmitButton = document.getElementById("artwork-submit-btn");
const myArtworksList = document.getElementById("my-artworks-list");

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

async function loadMyArtworks() {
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
        const artworks = result.data.artworks || [];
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

loadMyArtworks();

async function loadCommunityMembers() {
    const memberCount = document.getElementById("community-member-count");
    const memberList = document.getElementById("community-member-list");

    if (!memberCount || !memberList) return;

    const token = sessionStorage.getItem("earthToken");
    const currentUser = JSON.parse(sessionStorage.getItem("earthUser") || "null");

    try {
        const response = await fetch(
            `${API_BASE}/users/community`
        );

        if (!response.ok) {
            throw new Error("Failed to load community members.");

        }

        const result = await response.json();

        if (!result.success) {
            throw new Error("Unable to retrieve community members.");

        }
        memberCount.textContent = result.totalMembers;

        memberList.replaceChildren();

        if (result.users.length ===0) {
            const message = document.createElement("p");
            message.className = "community-message";
            message.textContent = "No community members yet.";
            memberList.appendChild(message);
            return;
        }

        result.users.forEach(function (user) {
            const member = document.createElement("div");
            member.className = "community-member";

            const avatar = document.createElement("div");
            avatar.className = "community-avatar";
            avatar.textContent = user.role === "admin" ? "★" : (user.username.charAt(0).toUpperCase() || "?");
            
            const info = document.createElement("div");
            info.className = "community-member-info";

            const name = document.createElement("p");
            name.className = "community-member-name";
            name.textContent = user.username;

            const role = document.createElement("span");
            role.className = "community-member-role";
            role.textContent = user.role === "admin" ? "Administrator" : "Member";
            info.append(name, role);
            member.append(avatar, info);
            if (
                token && 
                currentUser &&
                String(user._id) !== String(currentUser.id) &&
                user.role !== "admin"
            ) {
                const messageButton = document.createElement("button");
                messageButton.className = "community-message-btn";
                messageButton.textContent = "Message";

                member.appendChild(messageButton);

                messageButton.addEventListener("click", async () => {
                    try {
                        const response = await fetch(`${API_BASE}/messages/conversation`, {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${token}`
                            },
                            body: JSON.stringify({
                                recipientId: user._id
                            })
                        });

                        const result = await response.json();

                        if (!result.success) {
                            alert(result.message || "Unable to open conversation.");
                            return;
                        }
                        window.location.href = `messages.html?conversation=${result.conversation._id}`;

                    } catch (error) {
                        console.error("Error starting conversation:", error);
                        alert("Something went wrong while opening the conversation.");

                    }
                });

            }

            if (user.role === "admin") {
                const badge = document.createElement("span");
                badge.className = "community-member-role";
                badge.textContent = "Admin";
                member.appendChild(badge);

            }
            memberList.appendChild(member);

        });

    } catch (error) {
        console.error("Error loading community members:", error);

        memberList.replaceChildren();

        const message = document.createElement("p");
        message.className = "community-message";
        message.textContent= "Community members could  not be loaded.";

        memberList.appendChild(message);
    }
}
loadCommunityMembers();

async function loadUnreadMessageCount() {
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

