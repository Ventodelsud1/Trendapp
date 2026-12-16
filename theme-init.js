// Runs at the very start of <body> on every page.
// Kept as a separate file so the Content-Security-Policy can forbid inline scripts.

// 1. Clickjacking protection: GitHub Pages cannot send X-Frame-Options,
//    so refuse to be shown inside another site's frame.
if (window.top !== window.self) {
    document.documentElement.style.display = "none";
    try {
        window.top.location.replace(window.self.location.href);
    } catch (error) {}
}

// 2. Apply the theme before the first paint (no flash).
//    A theme chosen with the button wins; otherwise follow the phone/computer setting.
(function () {
    var saved = null;
    try {
        saved = localStorage.getItem("trendapp-theme");
    } catch (error) {}

    var systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (saved === "dark" || (saved !== "light" && systemDark)) {
        document.body.classList.add("dark-theme");
    }
})();
