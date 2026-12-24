window.PortfolioReducedMotionSettings = (() => {
    function initialize() {
        const enabled = PortfolioReducedMotionPreference.read();
        const value = enabled ? "On" : "Off";

        PortfolioSettingsState.setValue("motion", value);
        PortfolioSettingsSelection.updateOptionHighlights();
    }

    return { initialize };
})();