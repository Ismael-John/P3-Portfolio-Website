window.PortfolioAboutGalleryMotion = (() => {
    const preference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function isReduced() {
        return preference.matches ||
            document.documentElement.classList.contains("reduced-motion");
    }

    function getDuration(gallery) {
        const value = getComputedStyle(gallery)
            .getPropertyValue("--asg-transition-speed")
            .trim();

        const duration = parseFloat(value);

        if (!Number.isFinite(duration)) {
            return 500;
        }

        const positiveDuration = Math.max(0, duration);

        if (value.endsWith("ms")) {
            return positiveDuration;
        }

        return positiveDuration * 1000;
    }

    function listen(callback) {
        document.addEventListener(
            "portfolio:reducedmotionchange",
            callback
        );

        preference.addEventListener("change", callback);
    }

    return {
        isReduced,
        getDuration,
        listen
    };
})();