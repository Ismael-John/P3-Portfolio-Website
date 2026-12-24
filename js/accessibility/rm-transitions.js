window.PortfolioReducedMotionTransitions = (() => {
    const preference = window.PortfolioReducedMotionPreference;
    const reducedPage = window.PortfolioReducedMotionPage;

    let initialized = false;

    function initialize() {
        if (initialized) {
            return;
        }

        const forward = window.PortfolioForwardTransition;
        const backward = window.PortfolioBackTransition;

        if (!forward || !backward) {
            return;
        }

        const originalForward = forward.run;
        const originalBackward = backward.run;

        if (
            typeof originalForward !== "function" ||
            typeof originalBackward !== "function"
        ) {
            return;
        }

        forward.run = function (page, hitbox, onComplete) {
            if (preference.isEnabled()) {
                return reducedPage.forward(page, onComplete);
            }

            return originalForward.call(forward, page, hitbox, onComplete);
        };

        backward.run = function (page, onComplete) {
            if (preference.isEnabled()) {
                return reducedPage.backward(page, onComplete);
            }

            return originalBackward.call(backward, page, onComplete);
        };

        initialized = true;
    }

    initialize();

    return {
        initialize
    };
})();