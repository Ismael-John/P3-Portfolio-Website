window.PortfolioReducedMotionPreference = (() => {
    const STORAGE_KEY = "portfolio-reduced-motion";

    function read() {
        try {
            return localStorage.getItem(STORAGE_KEY) === "on";
        } catch {
            return false;
        }
    }

    function save(enabled) {
        const value = enabled ? "on" : "off";

        try {
            localStorage.setItem(STORAGE_KEY, value);
        } catch (error) {
            console.warn("Could not save reduced motion:", error);
        }
    }

    function isEnabled() {
        if (window.PortfolioReducedMotion) {
            return PortfolioReducedMotion.isEnabled();
        }

        return document.documentElement.classList.contains("reduced-motion") ||
            read();
    }

    return {
        read,
        save,
        isEnabled
    };
})();