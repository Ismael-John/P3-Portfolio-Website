window.PortfolioTransitionResize = (() => {
    function updateRadius(page) {
        const centerX = parseFloat(page.style.getPropertyValue("--forward-x"));
        const centerY = parseFloat(page.style.getPropertyValue("--forward-y"));

        if (!Number.isFinite(centerX) || !Number.isFinite(centerY)) {
            return;
        }

        const radius = PortfolioTransitionUtils.getRequiredRadius(centerX, centerY);

        page.style.setProperty("--forward-radius", radius + "px");
    }

    function update() {
        const pages = document.querySelectorAll(
            ".portfolio-page.opened, .portfolio-page.forward-reveal"
        );

        pages.forEach(updateRadius);
    }

    window.addEventListener("resize", update);

    return { update };
})();