window.PortfolioHologram = (() => {
    const HOLOGRAM_APPEAR_DELAY_MS = 1420;

    let hologram = null;
    let appearanceTimer = null;
    let hasAppeared = false;

    function getElement() {
        if (!hologram) {
            hologram = document.getElementById("menu-hologram");
        }

        return hologram;
    }

    function cancelTimer() {
        clearTimeout(appearanceTimer);
        appearanceTimer = null;
    }

    function playAnimation(isReturning = false) {
        const element = getElement();

        if (!element) {
            return;
        }

        cancelTimer();

        element.classList.remove(
            "hologram-visible",
            "hologram-hidden",
            "hologram-returning"
        );

        void element.offsetWidth;

        if (isReturning) {
            element.classList.add("hologram-returning");
        }

        element.classList.add("hologram-visible");

        hasAppeared = true;
    }

    function show() {
        playAnimation();
    }

    function hide() {
        const element = getElement();

        cancelTimer();

        if (!element) {
            return;
        }

        element.classList.remove("hologram-visible", "hologram-returning");
        element.classList.add("hologram-hidden");
    }

    function reset() {
        hasAppeared = false;
        hide();
    }

    function scheduleAppearance() {
        reset();

        appearanceTimer = setTimeout(() => {
            appearanceTimer = null;
            show();
        }, HOLOGRAM_APPEAR_DELAY_MS);
    }

    function restore() {
        if (hasAppeared) {
            playAnimation(true);
        }
    }

    return {
        show,
        hide,
        reset,
        scheduleAppearance,
        restore
    };
})();