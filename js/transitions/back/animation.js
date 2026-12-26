window.PortfolioBackAnimation = (() => {
    function getProgress(elapsed, delay, duration) {
        const progress = Math.min(Math.max((elapsed - delay) / duration, 0), 1);

        return PortfolioTransitionUtils.easeOutCubic(progress);
    }

    function updateCircle(circle, elapsed, delay, duration, maxRadius) {
        if (elapsed <= delay) {
            return;
        }

        const progress = getProgress(elapsed, delay, duration);

        circle.setAttribute("r", maxRadius * progress);
    }

    function run(mask, onComplete) {
        const config = PortfolioBackConfig;
        const maxRadius = config.getMaxRadius();
        const startTime = performance.now();

        function animate(now) {
            const elapsed = now - startTime;

            if (elapsed >= config.TRANSITION_DURATION) {
                onComplete();
                return;
            }

            updateCircle(
                mask.topRightCircle,
                elapsed,
                config.FIRST_CIRCLE_DELAY,
                config.FIRST_CIRCLE_DURATION,
                maxRadius
            );

            updateCircle(
                mask.bottomCircle,
                elapsed,
                config.SECOND_CIRCLE_DELAY,
                config.SECOND_CIRCLE_DURATION,
                maxRadius
            );

            requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    }

    return { run };
})();