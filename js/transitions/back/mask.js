window.PortfolioBackMask = (() => {
    function create(page) {
        const elements = PortfolioBackMaskElements;
        const config = PortfolioBackConfig;

        const svg = elements.createElement("svg");
        const defs = elements.createElement("defs");
        const mask = elements.createElement("mask");

        const maskId = "back-mask-" + Date.now();

        svg.classList.add("p3r-back-mask-svg");
        svg.setAttribute("width", "0");
        svg.setAttribute("height", "0");

        mask.setAttribute("id", maskId);
        mask.setAttribute("maskUnits", "userSpaceOnUse");
        mask.setAttribute("x", "0");
        mask.setAttribute("y", "0");
        mask.setAttribute("width", window.innerWidth);
        mask.setAttribute("height", window.innerHeight);

        const background = elements.createBackground();

        const topRight = config.getTopRightPosition();
        const bottom = config.getBottomPosition();

        const topRightCircle = elements.createCircle(topRight.x, topRight.y);
        const bottomCircle = elements.createCircle(bottom.x, bottom.y);

        mask.append(background, topRightCircle, bottomCircle);
        defs.append(mask);
        svg.append(defs);

        document.body.append(svg);

        const maskUrl = "url(#" + maskId + ")";

        page.style.mask = maskUrl;
        page.style.webkitMask = maskUrl;

        return {
            svg,
            topRightCircle,
            bottomCircle
        };
    }

    return { create };
})();