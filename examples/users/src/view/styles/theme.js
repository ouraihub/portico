(() => {
  const key = 'portico.users.theme';
  const themes = ['forest', 'graphite', 'dark'];
  let theme = 'forest';
  try {
    const saved = localStorage.getItem(key);
    if (themes.includes(saved)) theme = saved;
  } catch {
    // Storage may be disabled; the current page can still switch themes.
  }
  document.documentElement.dataset.theme = theme;
  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.getElementById('theme-picker');
    picker.value = theme;
    picker.addEventListener('change', () => {
      if (!themes.includes(picker.value)) return;
      document.documentElement.dataset.theme = picker.value;
      try {
        localStorage.setItem(key, picker.value);
      } catch {
        // Switching still works until the page is reloaded.
      }
    });
    picker.parentElement.hidden = false;
  });
})();
