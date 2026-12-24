
window.PortfolioReducedMotionFade = (() => {
    function fullScreen(page) {
        page.style.clipPath = "none";
        page.style.webkitClipPath = "none";
        page.style.mask = "none";
        page.style.webkitMask = "none";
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
