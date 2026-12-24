window.PortfolioSelectorConfig = (() => {
    const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
    const XLINK_NAMESPACE = "http://www.w3.org/1999/xlink";

    const CAUSTICS_IMAGE = "assets/images/caustics.png";

    const SELECTOR_PATH =
        "M 24.853754, 93.31573 135.14625, 49.684266 114.14751, 97.331142 Z";

    const SELECTOR_BACKGROUND_PATH =
        "M 12.7428765,95.50088 144.25712,47.499123 116.75625,95.465764 Z";

    const customTransforms = {
        "SOCIAL CONTACT": {
            scale: 6.5,
            offsetX: -50
        },
        "SITE SETTINGS": {
            scale: 5.8,
            offsetX: -50
        },
        "SKILLS": {
            scale: 3.9,
            offsetX: -40
        }
    };

    function getTransform(text) {
        const cleanText = text.replaceAll(" ", "");
        const defaultScale = Math.min(cleanText.length * 0.5 + 1.5, 4.8);

        const settings = customTransforms[text] || {
            scale: defaultScale,
            offsetX: -40
        };

        return "translate(" + settings.offsetX + ", -10) " +
            "rotate(8, 0, 100) " +
            "scale(" + settings.scale + ", 3)";
    }

    return {
        SVG_NAMESPACE,
        XLINK_NAMESPACE,
        CAUSTICS_IMAGE,
        SELECTOR_PATH,
        SELECTOR_BACKGROUND_PATH,
        getTransform
    };
})();