// Main init.
(function () {
  function init() {
    if (window.ScrollTrigger) {
      setTimeout(() => ScrollTrigger.refresh(), 300);
    }
    // remove loading state
    document.body.classList.remove("is-loading");
    document.body.classList.add("loaded");
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
