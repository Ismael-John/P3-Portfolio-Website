window.ExperienceInfoLayout = (() => {
    const DESIGN_WIDTH = 1100;
    const DESIGN_HEIGHT = 353;
    const VIEWPORT_MARGIN = 48;
    const MIN_SCALE = 0.1;

    function updateScale(overlay) {
        if (!overlay) {
            return;
        }

        const availableWidth = Math.max(
            0, window.innerWidth - VIEWPORT_MARGIN
        );

        const availableHeight = Math.max(
            0, window.innerHeight - VIEWPORT_MARGIN
        );

        const scale = Math.min(
            1,
            availableWidth / DESIGN_WIDTH,
            availableHeight / DESIGN_HEIGHT
        );

        overlay.style.setProperty(
            "--experience-info-responsive-scale",
            Math.max(MIN_SCALE, scale)
        );
    }

    function isExperiencePageActive() {
        const page = document.getElementById("page-experience");

        if (!page ||
            !page.isConnected ||
            page.hidden ||
            page.getAttribute("aria-hidden") === "true") {
            return false;
        }

        const style = window.getComputedStyle(page);

        return style.display !== "none" &&
            style.visibility !== "hidden" &&
            page.getClientRects().length > 0;
    }

    return {
        updateScale,
        isExperiencePageActive
    };
})();