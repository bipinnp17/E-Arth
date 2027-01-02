import { rememberLogin, forgetLogin } from "./session.js";
import { API_BASE } from "./gallery.js";
import { loadUnreadMessageCount } from "./messageBadge.js";
import { loadCommunityMembers } from "./community.js";


export const authModal = document.getElementById("auth-modal");
export const loginBtn = document.getElementById("login-btn");
export const signupBtn = document.getElementById("signup-btn");
export const closeAuthBtn = document.getElementById("close-auth");

export const authForm = document.getElementById("auth-form");
export const authTitle = document.getElementById("auth-title");
export const authDescription = document.getElementById("auth-description");
export const usernameGroup = document.getElementById("username-group");
export const authUsername = document.getElementById("auth-username");
export const authEmail = document.getElementById("auth-email");
export const authPassword = document.getElementById("auth-password");
export const authMessage = document.getElementById("auth-message");
export const otpGroup = document.getElementById("otp-group");
export const authOTP = document.getElementById("auth-otp");
export const verifyOTPBtn = document.getElementById("verify-otp-btn");
export const resendOTPBtn = document.getElementById("resend-otp-btn");

export const authSubmit = document.getElementById("auth-submit");
export const authSwitch = document.querySelector(".auth-switch");
export const authSwitchText = document.getElementById("auth-switch-text");
export const authSwitchBtn = document.getElementById("auth-switch-btn");

export const authPasswordGroup = authPassword.closest("div");

export let authMode = "login";
export let isVerifyingOTP = false;
export let pendingVerificationEmail = "";
export let previousAuthFocus = null;

export function openAuthModal(mode = "login") {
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

export function closeAuthModal() {
    if (!authModal) return;

    authModal.hidden = true;
    authModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("auth-modal-open");

    previousAuthFocus?.focus();
}

export function setAuthMode(mode) {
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
        rememberLogin();
        authMessage.textContent = "Login successful!";
        setTimeout(() => window.location.reload(), 600);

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

export function updateAuthNavbar() {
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
        forgetLogin();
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
            forgetLogin();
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
