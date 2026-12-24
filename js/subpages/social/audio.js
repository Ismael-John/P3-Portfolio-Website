window.PortfolioSocialAudio = (() => {
    let hoverAudio = null;
    let clickAudio = null;

    function initialize() {
        hoverAudio = hoverAudio || PortfolioAudio.createSound("socialHover");
        clickAudio = clickAudio || PortfolioAudio.createSound("socialClick");
    }

    function playHover() {
        PortfolioAudio.playSound(hoverAudio);
    }

    function playClick() {
        PortfolioAudio.playSound(clickAudio);
    }

    return {
        initialize,
        playHover,
        playClick
    };
})();