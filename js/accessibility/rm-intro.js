(() => {
    function terminateActiveIntro() {
        const intro = document.getElementById("intro");

        if (!intro || getComputedStyle(intro).display === "none") {
            return;
        }

        PortfolioStartupIntro.skipIntro();
    }

    function handleMotionChange(event) {
        if (event.detail.enabled) {
            terminateActiveIntro();
        }
    }

    document.addEventListener(
        "portfolio:reducedmotionchange",
        handleMotionChange
    );
})();