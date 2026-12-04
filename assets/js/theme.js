
// =================================
// AUTOMATIC SEASON DETECTION
// =================================

function getCurrentSeason() {
    const month = new Date().getMonth() + 1;

    if (month >= 3 && month <= 5) {
        return "spring";
    }

    if (month >= 6 && month <= 8) {
        return "summer";
    }

    if (month >= 9 && month <= 11) {
        return "autumn";
    }

    return "winter";
}

// =================================
// THEME SETTINGS
// =================================

const root = document.documentElement;

const seasonSelect = document.getElementById("season-select");
const themeToggle = document.getElementById("theme-toggle");

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

// Retrieve previous preferences

let selectedSeason = localStorage.getItem("season") || "auto";

let selectedTheme = localStorage.getItem("theme") ||
    (systemTheme.matches ? "night" : "day");

// =================================
// APPLY THE SELECTED COLORS
// =================================

function applyTheme() {
    const season = selectedSeason === "auto"
        ? getCurrentSeason()
        : selectedSeason;

    root.dataset.season = season;
    root.dataset.theme = selectedTheme;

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

// =================================
// SEASON SELECTOR
// =================================

seasonSelect.addEventListener("change", function () {
    selectedSeason = seasonSelect.value;

    localStorage.setItem("season", selectedSeason);

    applyTheme();
});

// =================================
// DAY AND NIGHT TOGGLE
// =================================

themeToggle.addEventListener("click", function () {
    selectedTheme =
        selectedTheme === "day" ? "night" : "day";

    localStorage.setItem("theme", selectedTheme);

    applyTheme();
});

// =================================
// INITIALIZE WEBSITE THEME
// =================================

applyTheme();
