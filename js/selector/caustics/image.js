window.PortfolioCausticsImage = (() => {
    function create(x, y) {
        const config = PortfolioSelectorConfig;

        const image = PortfolioSelectorSvg.createElement("image", {
            href: config.CAUSTICS_IMAGE,
            x,
            y,
            width: "1100",
            height: "550",
            preserveAspectRatio: "none"
        });

        image.setAttributeNS(
            config.XLINK_NAMESPACE,
            "xlink:href",
            config.CAUSTICS_IMAGE
        );

        return image;
    }

    return { create };
})();