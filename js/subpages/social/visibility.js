window.PortfolioSocialVisibility = (() => {
    const visibility = PortfolioVisibility;

    let observer = null;
    let visibilityFrame = null;
    let pageShowHandler = null;

    function isVisible(page) {
        return (
            visibility.isConnected(page) &&
            !visibility.hasHiddenAncestor(page) &&
            !visibility.hasAriaHiddenAncestor(page) &&
            visibility.isDisplayed(page) &&
            visibility.hasClientRects(page)
        );
    }

    function scheduleCheck(initialize, checkVisibility) {
        if (visibilityFrame !== null) {
            return;
        }

        visibilityFrame = requestAnimationFrame(() => {
            visibilityFrame = null;

            initialize();
            checkVisibility();
        });
    }

    function stopWatching() {
        if (observer) {
            observer.disconnect();
            observer = null;
        }

        if (pageShowHandler) {
            window.removeEventListener("pageshow", pageShowHandler);
            pageShowHandler = null;
        }

        if (visibilityFrame !== null) {
            cancelAnimationFrame(visibilityFrame);
            visibilityFrame = null;
        }
    }

    function watch(initialize, checkVisibility) {
        stopWatching();

        initialize();
        checkVisibility();

        pageShowHandler = () => {
            scheduleCheck(initialize, checkVisibility);
        };

        observer = new MutationObserver(pageShowHandler);

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: [
                "class",
                "style",
                "hidden",
                "aria-hidden"
            ]
        });

        window.addEventListener("pageshow", pageShowHandler);
    }

    return {
        isVisible,
        watch
    };
})();