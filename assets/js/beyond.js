const collectionTabs = document.querySelectorAll(".collection-tab");
const collectionPanels = document.querySelectorAll(".collection-panel");

collectionTabs.forEach(tab => {
    tab.addEventListener("click", () => {

        const selected = tab.dataset.collection;

        collectionTabs.forEach(item => {
            const active = item === tab;

            item.classList.toggle("active", active);
            item.setAttribute("aria-pressed", String(active));
        });

        collectionPanels.forEach(panel => {
            panel.hidden = panel.id !== selected;
        });

    });
});