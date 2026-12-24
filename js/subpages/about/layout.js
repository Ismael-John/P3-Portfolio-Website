window.PortfolioAboutLayout = (() => {
    const DESIGN_WIDTH = 1920;
    const DESIGN_HEIGHT = 1080;

    function getStage() {
        return document.querySelector(".about-stage");
    }

    function calculateScale() {
        const widthScale = window.innerWidth / DESIGN_WIDTH;
        const heightScale = window.innerHeight / DESIGN_HEIGHT;

        return Math.max(widthScale, heightScale);
    }

    function calculateOffset(scale) {
        const scaledWidth = DESIGN_WIDTH * scale;
        const scaledHeight = DESIGN_HEIGHT * scale;

        const offsetX = (window.innerWidth - scaledWidth) / 2;
        const offsetY = (window.innerHeight - scaledHeight) / 2;

        return {
            offsetX,
            offsetY
        };
    }

    function update() {
        const stage = getStage();

        if (!stage) {
            return;
        }

        const scale = calculateScale();
        const offset = calculateOffset(scale);

        stage.style.setProperty("--about-scale", scale);
        stage.style.setProperty("--about-offset-x", offset.offsetX + "px");
        stage.style.setProperty("--about-offset-y", offset.offsetY + "px");
    }

    function initialize() {
        update();
        window.addEventListener("resize", update);
    }

    initialize();

    return {
        update
    };
})();