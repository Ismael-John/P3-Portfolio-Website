window.PortfolioCausticsOverlay = (() => {
    const imagePositions = [
        { x: 0, y: -160 },
        { x: 1100, y: -160 },
        { x: 0, y: 390 },
        { x: 1100, y: 390 }
    ];

    function create(clipId) {
        const svg = PortfolioSelectorSvg;

        const overlay = svg.createElement("g", {
            "clip-path": "url(#" + clipId + ")"
        });

        overlay.classList.add("menu-caustics-overlay");

        const mover = svg.createElement("g");

        mover.classList.add("caustics-mover");

        imagePositions.forEach(position => {
            const image = PortfolioCausticsImage.create(
                position.x,
                position.y
            );

            mover.appendChild(image);
        });

        overlay.appendChild(mover);

        return overlay;
    }

    return { create };
})();