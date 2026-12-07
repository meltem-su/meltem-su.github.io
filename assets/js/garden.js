const filters = document.querySelectorAll(".garden-filter");
const entries = document.querySelectorAll(".garden-entry-row");
const empty = document.getElementById("garden-empty");

const categories = ["all", "projects", "papers", "learning"];

function applyFilter(category) {

    filters.forEach(button => {

        const active = button.dataset.filter === category;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));

    });

    let visible = 0;

    entries.forEach(entry => {

        entry.hidden =
            category !== "all" &&
            entry.dataset.category !== category;

        if (!entry.hidden) {
            visible++;
        }

    });

    if (empty) {
        empty.hidden = visible > 0;
    }

}

filters.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.filter;

        sessionStorage.setItem("gardenFilter", category);

        applyFilter(category);

    });

});

function restoreFilter() {

    const savedFilter = sessionStorage.getItem("gardenFilter");

    applyFilter(
        categories.includes(savedFilter) ? savedFilter : "all"
    );

}

restoreFilter();

window.addEventListener("pageshow", restoreFilter);