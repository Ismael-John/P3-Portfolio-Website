window.PortfolioForwardTransition = (() => {
    "use strict";

    const FALLBACK_DURATION = 700;
    const REVEAL_ANIMATION_NAME = "p3rDestinationReveal";

    function getOrigin(hitbox) {
        const rect = hitbox.getBoundingClientRect();

        return {
            centerX: rect.left + rect.width * 0.55,
            centerY: rect.top + rect.height * 0.52
        };
    }

    function setTransitionVariables(page, centerX, centerY, radius) {
        page.style.setProperty("--forward-x", centerX + "px");
        page.style.setProperty("--forward-y", centerY + "px");
        page.style.setProperty("--forward-radius", radius + "px");
    }

    function getTransitionDuration(page) {
        const styles = getComputedStyle(page);
        const value = styles.getPropertyValue("--forward-reveal-duration").trim();
        const number = parseFloat(value);

        if (!Number.isFinite(number)) {
            return FALLBACK_DURATION;
        }

        const duration = Math.max(0, number);

        if (value.endsWith("ms")) {
            return duration;
        }

        if (value.endsWith("s")) {
            return duration * 1000;
        }

        return FALLBACK_DURATION;
    }

    function run(page, hitbox, onComplete) {
        const origin = getOrigin(hitbox);
        const centerX = origin.centerX;
        const centerY = origin.centerY;

        const radius = PortfolioTransitionUtils.getRequiredRadius(
            centerX,
            centerY
        );

        const duration = getTransitionDuration(page);

        PortfolioForwardOverlay.create(centerX, centerY);
        setTransitionVariables(page, centerX, centerY, radius);

        page.classList.add("active");

        if (page.classList.contains("forward-reveal")) {
            page.classList.remove("forward-reveal");
            void page.offsetWidth;
        }

        let completed = false;
        let fallbackTimer = null;

        function cleanup() {
            page.removeEventListener("animationend", handleAnimation);
            page.removeEventListener("animationcancel", handleAnimation);

            clearTimeout(fallbackTimer);
        }

        function finishTransition() {
            if (completed) {
                return;
            }

            completed = true;
            cleanup();
            page.classList.add("opened");
            page.classList.remove("forward-reveal");

            PortfolioForwardOverlay.remove();

            if (typeof onComplete === "function") {
                onComplete();
            }
        }

        function handleAnimation(event) {
            if (event.target !== page ||
                event.animationName !== REVEAL_ANIMATION_NAME) {
                return;
            }

            finishTransition();
        }

        page.addEventListener("animationend", handleAnimation);
        page.addEventListener("animationcancel", handleAnimation);

        page.classList.add("forward-reveal");

        fallbackTimer = setTimeout(finishTransition, duration + 100);

        if (duration === 0) {
            finishTransition();
        }
    }

    return { run };
})();