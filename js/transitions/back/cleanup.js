window.PortfolioBackCleanup = (() => {
    function prepare(page) {
        page.classList.remove("opened");

        page.style.clipPath = "none";
        page.style.webkitClipPath = "none";
    }

    function finish(page, mask) {
        PortfolioTransitionReset.reset(page);
        mask.svg.remove();
    }

    return {
        prepare,
        finish
    };
})();