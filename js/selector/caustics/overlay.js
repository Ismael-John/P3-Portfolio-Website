window.PortfolioCausticsOverlay = (() => {
    function create(clipId) {
        const svg = PortfolioSelectorSvg;
        const patternId = clipId + "-pattern";

        const overlay = svg.createElement("g", {
            "clip-path": "url(#" + clipId + ")"
        });
        overlay.classList.add("menu-caustics-overlay");

        const defs = svg.createElement("defs");
        const pattern = svg.createElement("pattern", {
            id: patternId,
            patternUnits: "userSpaceOnUse",
            x: "0",
            y: "-160",
            width: "1100",
            height: "550",
            viewBox: "0 0 1100 550"
        });

        pattern.appendChild(PortfolioCausticsImage.create(0, 0));
        defs.appendChild(pattern);

        const mover = svg.createElement("rect", {
            x: "0",
            y: "-160",
            width: "2200",
            height: "1100",
            fill: "url(#" + patternId + ")"
        });
        mover.classList.add("caustics-mover");

        overlay.append(defs, mover);

        return overlay;
    }

    return { create };
})();