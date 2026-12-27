window.PortfolioRestorePage = (() => {
    function getHitbox(pageInfo) {
        const button = document.querySelector(pageInfo.buttonSelector);

        if (!button) {
            return null;
        }

        return button.querySelector(".menu-hitbox");
    }

    function run(pageInfo) {
        if (!pageInfo) {
            PortfolioClosePage.run();
            return;
        }

        const page = document.getElementById(pageInfo.pageId);

        if (!page) {
            return;
        }

        const hitbox = getHitbox(pageInfo);

        if (!hitbox) {
            return;
        }

        PortfolioPageCleanup.resetAllExcept(page);
        PortfolioPageState.setCurrentPage(page);

        PortfolioMenuVisibility.pauseForForwardTransition();

        PortfolioPageVideo.prepare(page, () => {
            PortfolioAudio.play("click");

            PortfolioForwardTransition.run(page, hitbox, () => {
                PortfolioMenu.hide();
                PortfolioMenu.disable();
            });
        });
    }

    return { run };
})();