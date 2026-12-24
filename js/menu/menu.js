window.PortfolioMenu = (() => {
    let initialized = false;

    function createMenuItems() {
        return PortfolioMenuState.getButtons().map((button, index) => {
            return PortfolioSelector.createSelector(button, index);
        });
    }

    function initialize(navigateCallback) {
        if (initialized) {
            PortfolioMenuState.setNavigateCallback(navigateCallback);
            return;
        }

        PortfolioMenuState.initialize();
        PortfolioMenuState.setNavigateCallback(navigateCallback);

        const menuItems = createMenuItems();

        PortfolioMenuState.setMenuItems(menuItems);
        PortfolioMenuSelection.selectFirst();
        PortfolioMenuEvents.initialize();

        initialized = true;
    }

    return {
        initialize,
        enable: PortfolioMenuVisibility.enable,
        disable: PortfolioMenuVisibility.disable,
        show: PortfolioMenuVisibility.show,
        hide: PortfolioMenuVisibility.hide
    };
})();