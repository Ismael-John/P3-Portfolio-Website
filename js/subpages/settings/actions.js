window.PortfolioSettingsActions = (() => {
    const config = window.PortfolioSettingsConfig;
    const elements = window.PortfolioSettingsElements;
    const selection = window.PortfolioSettingsSelection;

    const actionTimers = new Map();

    function flashActionButton(settingName) {
        if (!config.actionSettings.has(settingName)) {
            return;
        }

        const row = elements.getRow(settingName);
        const option = elements.getOptions(row)[0];

        if (!option) {
            return;
        }

        clearTimeout(actionTimers.get(settingName));

        option.classList.add("action-flash");

        const timer = setTimeout(() => {
            option.classList.remove("action-flash");
            actionTimers.delete(settingName);
        }, config.actionHighlightDuration);

        actionTimers.set(settingName, timer);
    }

    function activateAction(settingName) {
        if (!config.actionSettings.has(settingName)) {
            return;
        }

        selection.selectSetting(settingName);
        flashActionButton(settingName);

        window.PortfolioAudio?.play?.("click");

        if (settingName === "resume") {
            window.PortfolioPDFDownload.download();
        } else if (settingName === "report") {
            window.open(config.reportUrl, "_blank", "noopener,noreferrer");
        }
    }

    return { activateAction };
})();