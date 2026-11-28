// =========================================================
// MAHADEV BAZAR — Mobile Single-Page Telegram DM Config
// =========================================================
const TELEGRAM_USERNAME = "mahadevdealA1";

const telegramBtn = document.getElementById("telegramBtn");
const subNote = document.querySelector(".sub-note");

if (telegramBtn) {
  telegramBtn.href = `https://t.me/${TELEGRAM_USERNAME}`;
}

if (subNote) {
  subNote.textContent = `Direct Telegram DM • @${TELEGRAM_USERNAME}`;
}
