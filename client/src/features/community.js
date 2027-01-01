import { API_BASE } from "./gallery.js";


export async function loadCommunityMembers() {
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
