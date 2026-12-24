window.ExperienceVisibility = (() => {
    const visibility = PortfolioVisibility;

    function isVisible(page) {
        return (
            visibility.isConnected(page) &&
            !visibility.hasHiddenAncestor(page, true) &&
            !visibility.hasAriaHiddenAncestor(page) &&
            visibility.isDisplayed(page) &&
            visibility.isInsideViewport(page)
        );
    }

    function watch(page, onEnter, onLeave) {
        let wasVisible = false;
        let frame = null;

        function check() {
            frame = null;

            const visible = isVisible(page);

            if (visible === wasVisible) {
                return;
            }

            wasVisible = visible;

            if (visible) {
                onEnter();
            } else {
                onLeave();
            }
        }

        function scheduleCheck() {
            if (frame !== null) {
                return;
            }

            frame = requestAnimationFrame(check);
        }

        const intersectionObserver =
            new IntersectionObserver(scheduleCheck);

        intersectionObserver.observe(page);

        const mutationObserver =
            new MutationObserver(scheduleCheck);

        let element = page;

        while (element instanceof Element) {
            mutationObserver.observe(element, {
                attributes: true,
                attributeFilter: [
                    "class",
                    "style",
                    "hidden",
                    "inert",
                    "aria-hidden"
                ]
            });

            element = element.parentElement;
        }

        window.addEventListener("resize", scheduleCheck);
        window.addEventListener("pageshow", scheduleCheck);

        check();
    }

    return {
        isVisible,
        watch
    };
})();