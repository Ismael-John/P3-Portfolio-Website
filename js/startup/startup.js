window.PortfolioStartup = (() => {
    let initialized = false;
    let portfolioStarted = false;
    let startButton;

    function hasStarted() {
        return portfolioStarted;
    }

    function isIntroSoundFinished() {
        return PortfolioStartupIntro.isIntroSoundFinished();
    }

    function startPortfolio() {
        if (!PortfolioStartupLoading.isReady() || portfolioStarted) {
            return;
        }

        portfolioStarted = true;

        PortfolioStartupShine.stop();

        startButton.disabled = true;

        PortfolioStartupIntro.start();
    }

    function handleAssetsReady() {
        if (startButton.matches(":hover")) {
            PortfolioStartupShine.start();
        }
    }

    function initialize() {
        if (initialized) {
            return;
        }

        initialized = true;

        startButton = document.getElementById("startup-evoker-button");

        startButton.addEventListener("click", startPortfolio);

        PortfolioStartupShine.initialize();
        PortfolioStartupIntro.initialize();
        PortfolioStartupLoading.initialize(handleAssetsReady);
    }

    return {
        initialize,
        hasStarted,
        isIntroSoundFinished
    };
})();