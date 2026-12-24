window.PortfolioAudioPreference = (() => {
    const storageKey = PortfolioAudioConfig.storageKey;

    let enabled = readPreference();

    function readPreference() {
        try {
            return localStorage.getItem(storageKey) !== "off";
        } catch {
            return true;
        }
    }

    function savePreference() {
        try {
            localStorage.setItem(storageKey, enabled ? "on" : "off");
        } catch (error) {
            console.warn(error);
        }
    }

    function isEnabled() {
        return enabled;
    }

    function setEnabled(value) {
        const nextEnabled = Boolean(value);

        if (enabled === nextEnabled) return false;

        enabled = nextEnabled;
        savePreference();

        return true;
    }

    return {
        isEnabled,
        setEnabled
    };
})();