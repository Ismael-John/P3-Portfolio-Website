window.PortfolioForwardOverlay = (() => {
    const OVERLAY_ID = "p3r-transition-overlay";

    function remove() {
        const overlay = document.getElementById(OVERLAY_ID);

        if (overlay) {
            overlay.remove();
        }
    }

    function createCircle(className) {
        const circle = document.createElement("div");

        circle.className = "p3r-forward-circle " + className;

        return circle;
    }

    function create(centerX, centerY) {
        remove();

        const overlay = document.createElement("div");

        overlay.id = OVERLAY_ID;
        overlay.style.setProperty("--forward-x", centerX + "px");
        overlay.style.setProperty("--forward-y", centerY + "px");

        overlay.append(
            createCircle("p3r-forward-blue"),
            createCircle("p3r-forward-navy")
        );

        document.body.appendChild(overlay);

        return overlay;
    }

    return {
        create,
        remove
    };
})();