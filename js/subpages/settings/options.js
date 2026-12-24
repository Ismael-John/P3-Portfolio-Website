window.PortfolioSettingsOptions = (() => {
    const config = PortfolioSettingsConfig;
    const elements = PortfolioSettingsElements;
    const language = PortfolioSettingsLanguage;
    const state = PortfolioSettingsState;
    const selection = PortfolioSettingsSelection;

    function playSwitchSound(settingName) {
        if (settingName === "audio") {
            PortfolioAudio.playSettingsSwitch();
        } else {
            PortfolioAudio.play("settingsSwitch");
        }
    }

    function applyValue(settingName, option, nextValue) {
        state.setValue(settingName, nextValue);

        if (settingName === "language") {
            PortfolioLanguage.setLanguage(
                language.getLanguageOptionValue(option)
            );
        } else if (settingName === "audio") {
            state.updateAudioSetting(nextValue);
        } else if (settingName === "motion") {
            PortfolioReducedMotion.setEnabled(
                language.normalizeValue(nextValue) === "ON"
            );
        }
    }

    function selectOption(settingName, value, withSound = false) {
        if (!config.switcherSettings.has(settingName)) {
            return;
        }

        const row = elements.getRow(settingName);

        if (!row) {
            return;
        }

        const normalizedValue = language.normalizeValue(value);

        const matchingOption = elements.getOptions(row).find(option =>
            language.normalizeValue(language.getOptionValue(option)) ===
            normalizedValue
        );

        if (!matchingOption) {
            return;
        }

        const nextValue = language.getOptionValue(matchingOption);
        const previousValue = state.getValue(settingName);

        const changed =
            language.normalizeValue(previousValue) !==
            language.normalizeValue(nextValue);

        if (changed) {
            applyValue(settingName, matchingOption, nextValue);
        }

        selection.updateOptionHighlights();
        selection.selectSetting(settingName);

        if (changed && withSound) {
            playSwitchSound(settingName);
        }
    }

    return { selectOption };
})();