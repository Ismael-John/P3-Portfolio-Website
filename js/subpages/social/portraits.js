window.PortfolioSocialPortraits = (() => {
    const imageFolder = "assets/images/";

    function getPortrait(index, hovered) {
        return imageFolder + "social_" + index +
            (hovered ? "_h" : "") + ".png";
    }

    return {
        getPortrait
    };
})();