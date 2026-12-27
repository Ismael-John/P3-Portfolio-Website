window.PortfolioReducedMotionSettings = (() => {
    function initialize() {
        const mode = PortfolioReducedMotionPreference.read();

        const values = {
            full: "Full",
            partial: "Partial",
            off: "Off"
        };

        PortfolioSettingsState.setValue("motion", values[mode]);
        PortfolioSettingsSelection.updateOptionHighlights();
    }

    return { initialize };
})();