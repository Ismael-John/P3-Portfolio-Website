window.PortfolioReducedMotion = (() => {
    const preference = window.PortfolioReducedMotionPreference;
    const videos = window.PortfolioReducedMotionVideos;
    const settings = window.PortfolioReducedMotionSettings;

    let mode = preference.read();

    function getMode() {
        return mode;
    }

    function isEnabled() {
        return mode !== "off";
    }

    function updateDocument() {
        const root = document.documentElement;

        root.classList.toggle("reduced-motion", isEnabled());
        root.dataset.reducedMotion = mode;
    }

    function setMode(value) {
        const nextMode = preference.normalizeMode(value);

        if (mode === nextMode) {
            return false;
        }

        const previousMode = mode;
        mode = nextMode;

        preference.save(mode);
        updateDocument();

        if (mode === "full") {
            videos.freezeAll();
        } else if (previousMode === "full") {
            videos.resume();
        }

        document.dispatchEvent(
            new CustomEvent("portfolio:reducedmotionchange", {
                detail: {
                    enabled: isEnabled(),
                    mode
                }
            })
        );

        return true;
    }

    function setEnabled(value) {
        return setMode(value ? "full" : "off");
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
        getMode,
        isEnabled,
        setMode,
        setEnabled,
        refreshVideos
    };
})();