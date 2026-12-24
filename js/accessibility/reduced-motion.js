window.PortfolioReducedMotion = (() => {
    const preference = window.PortfolioReducedMotionPreference;
    const videos = window.PortfolioReducedMotionVideos;
    const settings = window.PortfolioReducedMotionSettings;

    let enabled = preference.read();

    function updateDocument() {
        const root = document.documentElement;

        root.classList.toggle("reduced-motion", enabled);
        root.dataset.reducedMotion = enabled ? "on" : "off";
    }

    function setEnabled(value) {
        const nextEnabled = Boolean(value);

        if (enabled === nextEnabled) {
            return false;
        }

        enabled = nextEnabled;

        preference.save(enabled);
        updateDocument();

        if (enabled) {
            videos.freezeAll();
        } else {
            videos.resume();
        }

        document.dispatchEvent(
            new CustomEvent("portfolio:reducedmotionchange", {
                detail: { enabled }
            })
        );

        return true;
    }

    function isEnabled() {
        return enabled;
    }

    function refreshVideos() {
        videos.refresh();
    }

    function initialize() {
        updateDocument();
        settings.initialize();
        videos.initialize();
    }

    initialize();

    return {
        isEnabled,
        setEnabled,
        refreshVideos
    };
})();