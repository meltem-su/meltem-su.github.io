// =================================
// AUTOMATIC SEASON DETECTION
// =================================

function getCurrentSeason() {
    const month = new Date().getMonth() + 1;

    if (month >= 3 && month <= 5) return "spring";
    if (month >= 6 && month <= 8) return "summer";
    if (month >= 9 && month <= 11) return "autumn";

    return "winter";
}

// =================================
// THEME SETTINGS
// =================================

const root = document.documentElement;

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

function readPreference(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function savePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Continue even if browser storage is unavailable.
    }
}

let selectedSeason = readPreference("season") || "auto";

let selectedTheme = readPreference("theme") ||
    (systemTheme.matches ? "night" : "day");

// =================================
// APPLY COLORS BEFORE PAGE RENDER
// =================================

function applyTheme() {
    const season = selectedSeason === "auto"
        ? getCurrentSeason()
        : selectedSeason;

    root.dataset.season = season;
    root.dataset.theme = selectedTheme;
}

applyTheme();

// =================================
// INITIALIZE INTERACTIVE CONTROLS
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const seasonSelect = document.getElementById("season-select");
    const themeToggle = document.getElementById("theme-toggle");

    function updateControls() {

        seasonSelect.value = selectedSeason;

        themeToggle.textContent =
            selectedTheme === "night" ? "☀" : "☾";

        themeToggle.setAttribute(
            "aria-label",
            selectedTheme === "night"
                ? "Switch to day garden"
                : "Switch to night garden"
        );
    }

    seasonSelect.addEventListener("change", function () {

        selectedSeason = seasonSelect.value;

        savePreference("season", selectedSeason);

        applyTheme();
        updateControls();

    });

    themeToggle.addEventListener("click", function () {

        selectedTheme =
            selectedTheme === "day" ? "night" : "day";

        savePreference("theme", selectedTheme);

        applyTheme();
        updateControls();

    });

    updateControls();

});