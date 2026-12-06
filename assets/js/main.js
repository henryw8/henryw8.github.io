(() => {
    const root = document.documentElement;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

    try {
        const theme = localStorage.getItem('theme');
        if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
    } catch {
        // The browser may disable storage.
    }

    document.addEventListener('DOMContentLoaded', () => {
        const button = document.getElementById('theme-toggle');
        const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
        const updateLabel = () => { button.textContent = dark() ? 'Light mode' : 'Dark mode'; };

        updateLabel();
        button.hidden = false;
        systemTheme.addEventListener('change', updateLabel);
        button.addEventListener('click', () => {
            root.dataset.theme = dark() ? 'light' : 'dark';
            updateLabel();
            try {
                localStorage.setItem('theme', root.dataset.theme);
            } catch {
                // Keep the selection for this page when storage is unavailable.
            }
        });
    });
})();
