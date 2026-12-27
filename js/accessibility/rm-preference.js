window.PortfolioReducedMotionPreference = (() => {
    const STORAGE_KEY = "portfolio-reduced-motion";

    function normalizeMode(value) {
        const mode = String(value ?? "").trim().toLowerCase();

        if (mode === "on" || mode === "full") {
            return "full";
        }

        return mode === "partial" ? "partial" : "off";
    }

    function read() {
        try {
            return normalizeMode(localStorage.getItem(STORAGE_KEY));
        } catch {
            return "off";
        }
    }

    function save(mode) {
        try {
            localStorage.setItem(STORAGE_KEY, normalizeMode(mode));
        } catch (error) {
            console.warn("Could not save reduced motion:", error);
        }
    }

    function getMode() {
        return window.PortfolioReducedMotion?.getMode() ?? read();
    }

    function isEnabled() {
        return getMode() !== "off";
    }

    function shouldFreezeVideos() {
        return getMode() === "full";
    }

    return {
        normalizeMode,
        read,
        save,
        getMode,
        isEnabled,
        shouldFreezeVideos
    };
})();