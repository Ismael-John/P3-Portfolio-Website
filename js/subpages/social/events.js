window.PortfolioSocialEvents = (() => {
    function bind(row, social) {
        row.addEventListener("mouseenter", () => {
            PortfolioSocialAudio.playHover();
        });

        row.addEventListener("click", event => {
            PortfolioSocialAudio.playClick();

            if (!social.url) {
                event.preventDefault();
            }
        });
    }

    return { bind };
})();