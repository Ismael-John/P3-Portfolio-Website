window.PortfolioRedOverlap = (() => {
    function create(text, maskId) {
        const svg = PortfolioSelectorSvg;

        const group = svg.createElement("g", {
            mask: "url(#" + maskId + ")"
        });

        const redText = svg.createText(text, "menu-svg-red");

        group.appendChild(redText);

        return group;
    }

    return { create };
})();