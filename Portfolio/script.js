(function () {
  const STORAGE_KEY = "shamis-theme";
  const ILLUSTRATION_STORAGE_KEY = "shamis-illustration-index";
  const MOBILE_BREAKPOINT = 767;

  // Add your illustrations here. On each visit, the next one is shown, then it cycles.
  const ILLUSTRATIONS = [
    {
      light: "assets/Desktop-LM-espressomachine.mov",
      dark: "assets/Desktop-DM-espressomachine.mov",
      mobileLight: "assets/Mobile-LM.mov",
      mobileDark: "assets/Mobile-DM.mov",
    },
    {
      light: "assets/light-mode-coffee.mov",
      dark: "assets/Darkmode-coffee.mov",
      mobileLight: "assets/Mobile-light-mode-coffee copy.mov",
      mobileDark: "assets/Mobile-Darkmode-coffee copy.mov",
    },
    {
      light: "assets/lightmode-scarf.mov",
      dark: "assets/Darkmode-scarf.mov",
      mobileLight: "assets/Mobilelightmode-scarf copy.mov",
      mobileDark: "assets/MobileDarkmode-scarf copy.mov",
    },
  ];

  let currentIllustrationIndex = 0;

  function getNextIllustrationIndex() {
    try {
      const saved = localStorage.getItem(ILLUSTRATION_STORAGE_KEY);
      const next = saved !== null ? parseInt(saved, 10) : 0;
      return Math.min(Math.max(0, next), ILLUSTRATIONS.length - 1);
    } catch (_) {
      return 0;
    }
  }

  function saveNextIllustrationIndex(index) {
    try {
      const next = (index + 1) % ILLUSTRATIONS.length;
      localStorage.setItem(ILLUSTRATION_STORAGE_KEY, String(next));
    } catch (_) {}
  }

  function applyIllustrationForViewport(index) {
    const set = ILLUSTRATIONS[index];
    if (!set) return;
    const isMobile = window.innerWidth <= MOBILE_BREAKPOINT;
    const container = document.querySelector(".main-content-bg");
    const lightEl = document.querySelector(".main-content-bg .theme-video--light");
    const darkEl = document.querySelector(".main-content-bg .theme-video--dark");
    if (container) container.setAttribute("data-illustration-index", String(index));
    const lightSrc = isMobile && set.mobileLight ? set.mobileLight : set.light;
    const darkSrc = isMobile && set.mobileDark ? set.mobileDark : set.dark;
    if (lightEl && lightSrc) lightEl.src = lightSrc;
    if (darkEl && darkSrc) darkEl.src = darkSrc;
    syncThemeVideos();
  }

  function initIllustrationCycle() {
    if (!ILLUSTRATIONS.length) return;
    currentIllustrationIndex = getNextIllustrationIndex();
    saveNextIllustrationIndex(currentIllustrationIndex);
    applyIllustrationForViewport(currentIllustrationIndex);
  }

  function getStoredTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (_) {
      return null;
    }
  }

  function setTheme(value) {
    if (value === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      if (value) localStorage.setItem(STORAGE_KEY, value);
      else localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
    syncThemeVideos();
  }

  function syncThemeVideos() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const lightVideo = document.querySelector(".theme-video--light");
    const darkVideo = document.querySelector(".theme-video--dark");
    if (lightVideo) {
      if (isDark) lightVideo.pause();
      else lightVideo.play().catch(function () {});
    }
    if (darkVideo) {
      if (isDark) darkVideo.play().catch(function () {});
      else darkVideo.pause();
    }
  }

  function initTheme() {
    const stored = getStoredTheme();
    if (stored === "dark" || stored === "light") {
      setTheme(stored);
    } else {
      setTheme("");
    }
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    setTheme(isDark ? "" : "dark");
  }

  document.addEventListener("DOMContentLoaded", function () {
    initIllustrationCycle();
    initTheme();
    const btn = document.querySelector(".theme-toggle");
    if (btn) btn.addEventListener("click", toggleTheme);
    window.addEventListener("resize", function () {
      applyIllustrationForViewport(currentIllustrationIndex);
    });
  });
})();
