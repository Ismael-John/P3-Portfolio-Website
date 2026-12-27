window.PortfolioReducedMotionFade = (() => {
    function fullScreen(page) {
        const previousX = parseFloat(page.style.getPropertyValue("--forward-x"));
        const previousY = parseFloat(page.style.getPropertyValue("--forward-y"));

        const centerX = Number.isFinite(previousX)
            ? previousX
            : window.innerWidth / 2;

        const centerY = Number.isFinite(previousY)
            ? previousY
            : window.innerHeight / 2;

        const radius = PortfolioTransitionUtils.getRequiredRadius(centerX, centerY);

        page.style.setProperty("--forward-x", centerX + "px");
        page.style.setProperty("--forward-y", centerY + "px");
        page.style.setProperty("--forward-radius", radius + "px");
    }

    function clear(page) {
        page.classList.remove(
            "reduced-motion-page-fade",
            "reduced-motion-page-enter",
            "reduced-motion-page-leave"
        );

        page.style.removeProperty("--reduced-page-fade-duration");
        page.style.removeProperty("opacity");
        page.style.removeProperty("transition");
    }

    function prepare(page, duration, opacity) {
        clear(page);
        fullScreen(page);

        page.style.setProperty(
            "--reduced-page-fade-duration",
            duration + "ms"
        );

        page.classList.add("reduced-motion-page-fade");
        page.style.opacity = opacity;
        page.style.transition = "none";
    }

    function animate(page, duration, update) {
        void page.offsetWidth;

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                page.style.transition = "opacity " + duration + "ms ease-in-out";
                update();
            });
        });
    }

    return {
        fullScreen,
        clear,
        prepare,
        animate
    };
})();