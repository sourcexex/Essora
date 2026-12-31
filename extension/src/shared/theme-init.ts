try {
  const stored = localStorage.getItem("essora-ext-color-scheme");
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta && (stored === "light" || stored === "dark")) {
    meta.setAttribute("content", stored);
  }
} catch {
  // ignore storage errors
}
