(function () {
  const WORK_UNLOCK_KEY = "shamis-work-unlocked";

  // Change this to your desired password (client-side only — not secure against determined users).
  const WORK_PASSWORD = "shamis";

  function isUnlocked() {
    try {
      return sessionStorage.getItem(WORK_UNLOCK_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function setUnlocked() {
    try {
      sessionStorage.setItem(WORK_UNLOCK_KEY, "1");
    } catch (_) {}
  }

  function showContent() {
    var gate = document.getElementById("work-gate");
    var content = document.getElementById("work-content");
    if (gate) gate.hidden = true;
    if (content) content.hidden = false;
  }

  function showGate() {
    var gate = document.getElementById("work-gate");
    var content = document.getElementById("work-content");
    if (gate) gate.hidden = false;
    if (content) content.hidden = true;
  }

  function handleSubmit(e) {
    e.preventDefault();
    var input = document.getElementById("work-password");
    var error = document.getElementById("work-gate-error");
    if (!input || !error) return;
    error.hidden = true;
    if (input.value === WORK_PASSWORD) {
      setUnlocked();
      showContent();
      input.value = "";
    } else {
      error.hidden = false;
      input.value = "";
      input.focus();
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("work-gate-form");
    if (form) form.addEventListener("submit", handleSubmit);

    if (isUnlocked()) {
      showContent();
    } else {
      showGate();
    }
  });
})();
