window.PortfolioBackConfig = (() => {
    const TRANSITION_DURATION = 330;

    const FIRST_CIRCLE_DELAY = 0;
    const SECOND_CIRCLE_DELAY = 55;

    const FIRST_CIRCLE_DURATION = 1000;
    const SECOND_CIRCLE_DURATION = 1000;

    const MAX_RADIUS_MULTIPLIER = 0.90;

    function getTopRightPosition() {
        return {
            x: window.innerWidth * 0.91,
            y: window.innerHeight * 0.10
        };
    }

    function getBottomPosition() {
        return {
            x: window.innerWidth * 0.30,
            y: window.innerHeight * 0.93
        };
    }

    function getMaxRadius() {
        const diagonal = Math.hypot(
            window.innerWidth,
            window.innerHeight
        );

        return diagonal * MAX_RADIUS_MULTIPLIER;
    }

    return {
        TRANSITION_DURATION,
        FIRST_CIRCLE_DELAY,
        SECOND_CIRCLE_DELAY,
        FIRST_CIRCLE_DURATION,
        SECOND_CIRCLE_DURATION,
        getTopRightPosition,
        getBottomPosition,
        getMaxRadius
    };
})();