window.PortfolioHistory = (() => {
    let initialized = false;

    function push(pageInfo) {
        history.pushState(
            { page: pageInfo.historyName },
            "",
            "#" + pageInfo.historyName
        );
    }

    function reset() {
        history.replaceState(
            { page: null },
            "",
            window.location.pathname
        );
    }

    function handlePopState(event) {
        if (!event.state || !event.state.page) {
            const currentPage = PortfolioPageState.getCurrentPage();

            if (currentPage) {
                PortfolioAudio.play("back");
            }

            PortfolioClosePage.run();
            return;
        }

        const pageInfo = PortfolioPageMap.getByHistoryName(event.state.page);

        PortfolioRestorePage.run(pageInfo);
    }

    function initialize() {
        if (initialized) return;

        window.addEventListener("popstate", handlePopState);
        reset();

        initialized = true;
    }

    return {
        initialize,
        push
    };
})();