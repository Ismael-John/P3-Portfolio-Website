window.PortfolioSkillsLifecycle = (() => {
    let wasVisible = false;
    let checkQueued = false;
    let initialized = false;
    let visibilityFrame = null;
    let observedPage = null;
    let actions = null;

    const intersectionObserver =
        new IntersectionObserver(scheduleVisibilityCheck);

    function checkRoot() {
        const page = PortfolioSkillsUtils.getPage();

        if (!page) {
            actions.clearRoot();
            PortfolioSkillsCategorySelector.reset();
            return;
        }

        const root = page.querySelector("#skills-interface");

        if (
            !root ||
            root !== actions.getRoot() ||
            !root.querySelector(".skills-content")
        ) {
            actions.render();
        }
    }

    function onPageEnter() {
        const root = actions.getRoot();

        PortfolioSkillsCategorySelector.positionSelector(
            root,
            actions.getActiveCategory(),
            true
        );

        PortfolioSkillsCardSelection.apply(
            root,
            actions.getSelectedSkill()
        );

        PortfolioSkillsEntryAnimation.playEntry(root);
    }

    function onResize() {
        const position =
            PortfolioSkillsCategorySelector.getPosition() ??
            actions.getActiveCategory();

        PortfolioSkillsCategorySelector.positionSelector(
            actions.getRoot(),
            position,
            true
        );
    }

    function checkVisibility() {
        visibilityFrame = null;

        const visible = PortfolioSkillsUtils.isPageVisible();
        const previouslyVisible = wasVisible;

        wasVisible = visible;

        if (visible && !previouslyVisible) {
            checkRoot();
            onPageEnter();
        }
    }

    function scheduleVisibilityCheck() {
        if (visibilityFrame !== null) {
            return;
        }

        visibilityFrame = requestAnimationFrame(checkVisibility);
    }

    function observePage() {
        const page = PortfolioSkillsUtils.getPage();

        if (page === observedPage) {
            return;
        }

        intersectionObserver.disconnect();

        observedPage = page;
        wasVisible = false;

        if (page) {
            intersectionObserver.observe(page);
        }
    }

    function queueCheck() {
        if (checkQueued) {
            return;
        }

        checkQueued = true;

        queueMicrotask(() => {
            checkQueued = false;

            checkRoot();
            observePage();
            scheduleVisibilityCheck();
        });
    }

    function initialize(newActions) {
        actions = newActions;

        if (initialized) {
            checkRoot();
            return;
        }

        initialized = true;

        const container =
            document.getElementById("page-container") ||
            document.body;

        const observer = new MutationObserver(queueCheck);

        observer.observe(container, {
            childList: true,
            subtree: true
        });

        const visibilityObserver =
            new MutationObserver(scheduleVisibilityCheck);

        visibilityObserver.observe(document.documentElement, {
            attributes: true,
            subtree: true,
            attributeFilter: [
                "class",
                "style",
                "hidden",
                "inert"
            ]
        });

        window.addEventListener("resize", () => {
            onResize();
            scheduleVisibilityCheck();
        });

        window.addEventListener("pageshow", scheduleVisibilityCheck);

        checkRoot();
        observePage();
        checkVisibility();
    }

    return { initialize };
})();