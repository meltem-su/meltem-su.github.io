const filters = document.querySelectorAll(".garden-filter");
const entries = document.querySelectorAll(".garden-entry-row");
const empty = document.getElementById("garden-empty");

filters.forEach(button => {
    button.addEventListener("click", () => {

        const category = button.dataset.filter;

        filters.forEach(filter => {
            const active = filter === button;
            filter.classList.toggle("active", active);
            filter.setAttribute("aria-pressed", String(active));
        });

        let visible = 0;

        entries.forEach(entry => {
            entry.hidden =
                category !== "all" &&
                entry.dataset.category !== category;

            if (!entry.hidden) visible++;
        });

        if (empty) empty.hidden = visible > 0;

    });
});