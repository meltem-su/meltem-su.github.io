document.querySelectorAll("a[href]").forEach(link => {

    const url = new URL(link.href, window.location.href);

    const isExternal =
        ["http:", "https:"].includes(url.protocol) &&
        url.origin !== window.location.origin;

    const isPDF = url.pathname.toLowerCase().endsWith(".pdf");

    if (isExternal || isPDF) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    }

});