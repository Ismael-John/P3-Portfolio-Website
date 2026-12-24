window.PortfolioBackTransition = (() => {
    function run(page, onComplete) {
        PortfolioBackCleanup.prepare(page);

        const mask = PortfolioBackMask.create(page);

        PortfolioBackAnimation.run(mask, () => {
            PortfolioBackCleanup.finish(page, mask);

            if (onComplete) {
                onComplete();
            }
        });
    }

    return { run };
})();