// =========================================================
// MAHADEV BAZAR — Mobile Single-Page Telegram DM & Autoplay
// =========================================================
const TELEGRAM_USERNAME = "mahadevdealA1";

const telegramBtn = document.getElementById("telegramBtn");
const subNote = document.querySelector(".sub-note");
const showcaseVideo = document.getElementById("showcaseVideo");

if (telegramBtn) {
  telegramBtn.href = `https://t.me/${TELEGRAM_USERNAME}`;
}

if (subNote) {
  subNote.textContent = `Direct Telegram DM • @${TELEGRAM_USERNAME}`;
}

// Enforce reliable muted autoplay across mobile & in-app browsers
function tryAutoplay() {
  if (!showcaseVideo) return;
  showcaseVideo.muted = true;
  showcaseVideo.defaultMuted = true;
  showcaseVideo.playsInline = true;

  if (showcaseVideo.paused) {
    const playPromise = showcaseVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }
}

if (showcaseVideo) {
  tryAutoplay();
  showcaseVideo.addEventListener("loadedmetadata", tryAutoplay);
  showcaseVideo.addEventListener("canplay", tryAutoplay);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) tryAutoplay();
  });

  // Fallback for strict power-saving/in-app WebViews on first touch
  const unlockOnce = () => {
    tryAutoplay();
    document.removeEventListener("touchstart", unlockOnce);
    document.removeEventListener("click", unlockOnce);
  };
  document.addEventListener("touchstart", unlockOnce, { passive: true });
  document.addEventListener("click", unlockOnce, { passive: true });
}
