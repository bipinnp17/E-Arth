// keeps a copy of the login in localstorage and restores it later
const KEYS = ["earthToken", "earthUser"];

export function forgetLogin() {
  KEYS.forEach((key) => localStorage.removeItem(key));
}

export function rememberLogin() {
  forgetLogin();
  if (!document.getElementById("auth-remember")?.checked) return;
  KEYS.forEach((key) => localStorage.setItem(key, sessionStorage.getItem(key)));
}

function isExpired(token) {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(payload)).exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

const saved = localStorage.getItem("earthToken");
if (saved && isExpired(saved)) forgetLogin();
else if (saved && !sessionStorage.getItem("earthToken")) {
  KEYS.forEach((key) => sessionStorage.setItem(key, localStorage.getItem(key)));
}