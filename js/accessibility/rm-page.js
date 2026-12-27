window.PortfolioReducedMotionPage = (() => {
    const fade = window.PortfolioReducedMotionFade;

    const CONFIG = {
        forwardDuration: 350,
        backwardDuration: 250
    };

    function forward(page, onComplete) {
        if (!page) {
            onComplete?.();
            return;
        }

        window.PortfolioForwardOverlay?.remove?.();

        if (PortfolioReducedMotionPreference.getMode() === "partial") {
            fade.clear(page);
            fade.fullScreen(page);
            page.classList.add("active", "opened");

            onComplete?.();
            return;
        }

        fade.prepare(page, CONFIG.forwardDuration, "0");

        page.classList.add(
            "reduced-motion-page-enter",
            "active"
        );

        fade.animate(page, CONFIG.forwardDuration, () => {
            page.classList.remove("reduced-motion-page-enter");
            page.style.opacity = "1";
        });

        setTimeout(() => {
            page.classList.add("opened");

            fade.clear(page);
            fade.fullScreen(page);

            onComplete?.();
        }, CONFIG.forwardDuration + 50);
    }

    function backward(page, onComplete) {
        if (!page) {
            onComplete?.();
            return;
        }

        if (PortfolioReducedMotionPreference.getMode() === "partial") {
            fade.clear(page);
            PortfolioTransitionReset.reset(page);

            onComplete?.();
            return;
        }

        fade.prepare(page, CONFIG.backwardDuration, "1");

        fade.animate(page, CONFIG.backwardDuration, () => {
            page.classList.add("reduced-motion-page-leave");
            page.style.opacity = "0";
        });

        setTimeout(() => {
            fade.clear(page);
            PortfolioTransitionReset.reset(page);

            onComplete?.();
        }, CONFIG.backwardDuration + 50);
    }

    return {
        forward,
        backward
    };
})();