window.PortfolioSocialOutline = (() => {
    const svgNamespace = "http://www.w3.org/2000/svg";

    function create() {
        const svg = document.createElementNS(svgNamespace, "svg");
        const path = document.createElementNS(svgNamespace, "path");

        svg.setAttribute("class", "social-row-selection");
        svg.setAttribute("viewBox", "0 0 1000 100");
        svg.setAttribute("preserveAspectRatio", "none");
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");

        path.setAttribute("class", "social-row-selection-path");
        path.setAttribute("d", "M 3 3 L 997 3 L 977 97 L 3 97 Z");

        svg.appendChild(path);

        return svg;
    }

    return { create };
})();