window.PortfolioSocialVisibility = (() => {
    const visibility = PortfolioVisibility;

    let observer = null;
    let observedRoot = null;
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
            observePage();
            checkVisibility();
        });
    }

    function observePage() {
        const root = document.getElementById("page-social") ||
            document.getElementById("page-container") ||
            document.body;

        if (root === observedRoot) {
            return;
        }

        observer.disconnect();
        observedRoot = root;

        let element = root;

        while (element instanceof Element) {
            observer.observe(element, {
                childList: true,
                attributes: true,
                attributeFilter: [
                    "class",
                    "style",
                    "hidden",
                    "aria-hidden"
                ]
            });

            element = element.parentElement;
        }
    }

    function stopWatching() {
        if (observer) {
            observer.disconnect();
            observer = null;
            observedRoot = null;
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

        observePage();

        window.addEventListener("pageshow", pageShowHandler);
    }

    return {
        isVisible,
        watch
    };
})();