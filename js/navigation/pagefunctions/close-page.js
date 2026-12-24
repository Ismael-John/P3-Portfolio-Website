window.PortfolioClosePage = (() => {
    function run() {
        const currentPage = PortfolioPageState.getCurrentPage();

        if (!currentPage) {
            PortfolioMenu.show();
            PortfolioMenu.enable();
            return;
        }

        PortfolioMenu.disable();
        PortfolioPageVideo.pause(currentPage);
        PortfolioMenu.show();

        PortfolioBackTransition.run(currentPage, () => {
            PortfolioPageVideo.reset(currentPage);
            PortfolioPageState.setCurrentPage(null);
            PortfolioMenu.enable();
        });
    }

    return { run };
})();