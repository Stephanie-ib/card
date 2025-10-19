// Elements
const timeEl = document.querySelector('[data-testid="test-user-time"]');
const avatarImg = document.querySelector('[data-testid="test-user-avatar"]');
const avatarUrlInput = document.querySelector(
  '[data-testid="test-avatar-url-input"]'
);
const setAvatarBtn = document.querySelector(
  '[data-testid="test-avatar-set-button"]'
);
const avatarFileInput = document.querySelector(
  '[data-testid="test-avatar-file-input"]'
);

// Render timestamp
function renderTime() {
  const now = Date.now();
  timeEl.textContent = String(now);
  timeEl.setAttribute("datetime", new Date(now).toISOString());
}

renderTime();
setInterval(renderTime, 1000);

// Set avatar from URL
setAvatarBtn.addEventListener("click", () => {
  const url = (avatarUrlInput.value || "").trim();
  if (!url) {
    avatarUrlInput.focus();
    return;
  }

  // Basic URL validation
  try {
    new URL(url);
    avatarImg.src = url;
    avatarUrlInput.value = "";
  } catch (e) {
    alert("Please enter a valid image URL");
  }
});

// Upload file and set preview
avatarFileInput.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const objectUrl = URL.createObjectURL(file);
  avatarImg.src = objectUrl;
});

// Accessibility: keyboard "Enter" on input triggers set button
avatarUrlInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    setAvatarBtn.click();
  }
});

// Avatar image error handling
avatarImg.addEventListener("error", function () {
  console.error("Failed to load avatar image");
  // Optional: Set a fallback image
  this.style.background = "linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)";
});

console.log("Profile Card Component initialized");
console.log("Current timestamp:", Date.now());
