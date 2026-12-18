(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="theme-color"]');
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const currentTheme = () => root.dataset.theme || (system.matches ? "dark" : "light");

  function updateTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    const label = next === "dark" ? "Dark appearance" : "Light appearance";
    themeButton.textContent = label;
    themeButton.setAttribute("aria-label", `Switch to ${label.toLowerCase()}`);
    meta.content = currentTheme() === "dark" ? "#171813" : "#f7f0dc";
  }

  themeButton.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("iicr-theme", next); } catch (_) {}
    updateTheme();
  });
  system.addEventListener("change", updateTheme);
  updateTheme();
})();
