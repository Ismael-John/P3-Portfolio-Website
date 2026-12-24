window.PortfolioSocialPortraits = (() => {
    const imageFolder = "assets/images/";
    const preloadedImages = new Map();

    function getPortrait(index, hovered) {
        return imageFolder + "social_" + index +
            (hovered ? "_h" : "") + ".png";
    }

    function preloadPortrait(path) {
        if (preloadedImages.has(path)) {
            return;
        }

        const image = new Image();

        image.src = path;

        preloadedImages.set(path, image);
    }

    function preloadPortraits() {
        PortfolioSocialData.forEach(social => {
            preloadPortrait(getPortrait(social.index, false));
            preloadPortrait(getPortrait(social.index, true));
        });
    }

    return {
        getPortrait,
        preloadPortraits
    };
})();