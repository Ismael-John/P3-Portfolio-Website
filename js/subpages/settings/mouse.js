window.PortfolioSettingsMouse = (() => {
    const config = window.PortfolioSettingsConfig;
    const elements = window.PortfolioSettingsElements;
    const language = window.PortfolioSettingsLanguage;
    const state = window.PortfolioSettingsState;
    const selection = window.PortfolioSettingsSelection;
    const options = window.PortfolioSettingsOptions;
    const actions = window.PortfolioSettingsActions;

    function getEventRow(event) {
        if (!(event.target instanceof Element)) {
            return null;
        }

        const page = elements.getPage();

        if (!page || !page.contains(event.target)) {
            return null;
        }

        const row = event.target.closest(config.rowSelector);

        return row && page.contains(row) ? row : null;
    }

    function handleMouseOver(event) {
        const row = getEventRow(event);

        if (!row) {
            return;
        }

        const previous = event.relatedTarget;

        if (previous instanceof Node && row.contains(previous)) {
            return;
        }

        const settingName = row.dataset.setting;
        const changed = state.getSelectedSetting() !== settingName;

        if (!changed && row.classList.contains("selected")) {
            return;
        }

        selection.selectSetting(settingName);

        if (changed) {
            window.PortfolioAudio?.play?.("hover");
        }
    }

    function handleClick(event) {
        const row = getEventRow(event);

        if (!row) {
            return;
        }

        const settingName = row.dataset.setting;
        const option = event.target.closest(config.optionSelector);

        if (!option || !row.contains(option)) {
            selection.selectSetting(settingName);
            return;
        }

        if (config.actionSettings.has(settingName)) {
            actions.activateAction(settingName);
            return;
        }

        selection.selectSetting(settingName);

        options.selectOption(
            settingName,
            language.getOptionValue(option),
            true
        );
    }

    return {
        handleMouseOver,
        handleClick
    };
})();