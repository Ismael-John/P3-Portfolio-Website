window.PortfolioTransitionUtils = (() => {
    function easeOutCubic(value) {
        return 1 - Math.pow(1 - value, 3);
    }

    function getRequiredRadius(centerX, centerY) {
        const horizontalDistance = Math.max(centerX, window.innerWidth - centerX);
        const verticalDistance = Math.max(centerY, window.innerHeight - centerY);

        return Math.ceil(Math.hypot(horizontalDistance, verticalDistance)) + 2;
    }

    return {
        easeOutCubic,
        getRequiredRadius
    };
})();