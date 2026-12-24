window.PortfolioCausticsClip = (() => {
    function create(text, index) {
        const svg = PortfolioSelectorSvg;
        const clipId = "caustics-text-clip-" + index;

        const clip = svg.createElement("clipPath", {
            id: clipId,
            clipPathUnits: "userSpaceOnUse"
        });

        const clipText = svg.createText(text, "caustics-clip-text");

        clip.appendChild(clipText);

        return {
            element: clip,
            id: clipId
        };
    }

    return { create };
})();