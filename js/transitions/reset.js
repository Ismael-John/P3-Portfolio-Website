window.PortfolioTransitionReset = (() => {
    function reset(page) {
        if (!page) {
            return;
        }

        page.classList.remove("active", "opened", "forward-reveal");

        page.style.clipPath = "";
        page.style.webkitClipPath = "";
        page.style.mask = "";
        page.style.webkitMask = "";
        page.style.willChange = "";

        page.style.removeProperty("--forward-x");
        page.style.removeProperty("--forward-y");
        page.style.removeProperty("--forward-radius");
    }

    return { reset };
})();