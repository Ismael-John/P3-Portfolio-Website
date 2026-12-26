(() => {
    const DESIGN_WIDTH = 1920;
    const DESIGN_HEIGHT = 1080;
    const root = document.documentElement;

    let previousWidth = 0;
    let previousHeight = 0;
    let resizeFrame = null;

    function update() {
        resizeFrame = null;

        const width = root.clientWidth;
        const height = root.clientHeight;

        if (!width || !height ||
            (width === previousWidth && height === previousHeight)) {
            return;
        }

        previousWidth = width;
        previousHeight = height;

        const widthScale = width / DESIGN_WIDTH;
        const heightScale = height / DESIGN_HEIGHT;

        root.style.setProperty("--viewport-fit-scale", Math.min(widthScale, heightScale));
        root.style.setProperty("--viewport-cover-scale", Math.max(widthScale, heightScale));
    }

    function scheduleUpdate() {
        if (resizeFrame === null) {
            resizeFrame = requestAnimationFrame(update);
        }
    }

    update();
    window.addEventListener("resize", scheduleUpdate);
    document.addEventListener("fullscreenchange", scheduleUpdate);
})();