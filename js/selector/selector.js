window.PortfolioSelector = (() => {
    function createSvg() {
        const svg = PortfolioSelectorSvg.createElement("svg", {
            viewBox: "0 0 950 200",
            width: "950",
            height: "200"
        });

        svg.classList.add("menu-svg");

        return svg;
    }

    function createDefinitions(mask, clip) {
        const defs = PortfolioSelectorSvg.createElement("defs");

        defs.append(mask.element, clip.element);

        return defs;
    }

    function createSelector(button, index) {
        const text = button.textContent.trim();

        button.textContent = "";
        button.setAttribute("aria-label", text);

        const transform = PortfolioSelectorConfig.getTransform(text);

        const svg = createSvg();
        const mask = PortfolioSelectorMask.create(index, transform);
        const clip = PortfolioCausticsClip.create(text, index);

        const definitions = createDefinitions(mask, clip);
        const normalText = PortfolioSelectorSvg.createText(text, "menu-svg-text");
        const caustics = PortfolioCausticsOverlay.create(clip.id);
        const graphic = PortfolioSelectorGraphic.create(transform);
        const selectedText = PortfolioSelectorSvg.createText(text, "menu-svg-selected-text");
        const redOverlap = PortfolioRedOverlap.create(text, mask.id);

        svg.append(
            definitions,
            normalText,
            caustics,
            graphic,
            selectedText,
            redOverlap
        );

        const hitbox = PortfolioSelectorHitbox.create(text);

        button.append(svg, hitbox);

        return {
            button,
            hitbox
        };
    }

    return { createSelector };
})();