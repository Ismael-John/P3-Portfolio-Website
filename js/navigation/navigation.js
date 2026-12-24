window.PortfolioNavigation = (() => {
    let initialized = false;

    function open(buttonName, hitbox) {
        const pageInfo = PortfolioPageMap.getByButtonName(buttonName);

        if (!pageInfo || !document.getElementById(pageInfo.pageId)) {
            PortfolioMenu.enable();
            return;
        }

        PortfolioHistory.push(pageInfo);
        PortfolioOpenPage.run(pageInfo, hitbox);
    }

    function initialize() {
        if (initialized) return;

        PortfolioPageState.initialize();
        PortfolioHistory.initialize();

        initialized = true;
    }

    return {
        initialize,
        open
    };
})();