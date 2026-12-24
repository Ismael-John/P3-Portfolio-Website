window.PortfolioPageCleanup = (() => {
    function resetPages(activePage, includeActivePage) {
        PortfolioPageState.getPages().forEach(page => {
            if (page === activePage) {
                if (includeActivePage) {
                    PortfolioTransitionReset.reset(page);
                }

                return;
            }

            PortfolioTransitionReset.reset(page);
            PortfolioPageVideo.pause(page);
        });
    }

    function resetOthers(activePage) {
        resetPages(activePage, false);
    }

    function resetAllExcept(activePage) {
        resetPages(activePage, true);
    }

    return {
        resetOthers,
        resetAllExcept
    };
})();