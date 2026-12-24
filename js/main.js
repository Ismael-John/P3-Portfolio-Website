function initializePortfolio() {
    PortfolioNavigation.initialize();

    PortfolioMenu.initialize((buttonName, hitbox) => {
        PortfolioNavigation.open(buttonName, hitbox);
    });

    PortfolioStartup.initialize();
}

initializePortfolio();