window.PortfolioSelectorMask = (() => {
    function create(index, transform) {
        const svg = PortfolioSelectorSvg;
        const config = PortfolioSelectorConfig;

        const maskId = "selector-mask-" + index;

        const mask = svg.createElement("mask", {
            id: maskId,
            maskUnits: "userSpaceOnUse",
            maskContentUnits: "userSpaceOnUse",
            x: "0",
            y: "0",
            width: "950",
            height: "200"
        });

        const background = svg.createElement("rect", {
            width: "100%",
            height: "100%",
            fill: "black"
        });

        const group = svg.createElement("g", {
            transform,
            "transform-origin": "left center"
        });

        const white = svg.createPath(
            config.SELECTOR_PATH,
            "white"
        );

        const pulse = svg.createPath(
            config.SELECTOR_BACKGROUND_PATH,
            "white",
            "selector-mask-pulse"
        );

        group.append(white, pulse);
        mask.append(background, group);

        return {
            element: mask,
            id: maskId
        };
    }

    return { create };
})();