window.ExperienceInfoAudio = (() => {
    let clickAudio = null;

    function initialize() {
        clickAudio = PortfolioAudio.createSound("popupClick");
    }

    function playClick() {
        PortfolioAudio.playSound(clickAudio);
    }

    return {
        initialize,
        playClick
    };
})();