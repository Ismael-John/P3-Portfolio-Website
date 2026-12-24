window.PortfolioOpenPage = (() => {
    function run(pageInfo, hitbox) {
        if (!pageInfo) {
            PortfolioMenu.enable();
            return;
        }

        const page = document.getElementById(pageInfo.pageId);

        if (!page) {
            PortfolioMenu.enable();
            return;
        }

        PortfolioPageState.setCurrentPage(page);
        PortfolioPageCleanup.resetOthers(page);

        PortfolioPageVideo.prepare(page, () => {
            PortfolioForwardTransition.run(page, hitbox, () => {
                PortfolioMenu.hide();
            });
        });
    }

    return { run };
})();