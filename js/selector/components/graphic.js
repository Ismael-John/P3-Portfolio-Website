window.PortfolioSelectorGraphic = (() => {
    function create(transform) {
        const svg = PortfolioSelectorSvg;
        const config = PortfolioSelectorConfig;

        const group = svg.createElement("g", {
            transform,
            "transform-origin": "left center"
        });

        group.classList.add("selector-graphic");

        const pink = svg.createElement("path", {
            d: config.SELECTOR_BACKGROUND_PATH
        });

        pink.classList.add("selector-pink");

        const white = svg.createPath(
            config.SELECTOR_PATH,
            "#FFFFFF"
        );

        group.append(pink, white);

        return group;
    }

    return { create };
})();