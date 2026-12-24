window.PortfolioSettingsState = (() => {
    const config = window.PortfolioSettingsConfig;
    const language = window.PortfolioSettingsLanguage;

    let selectedSetting = config.defaultSetting;

    const selectedValues = {
        ...config.defaultValues
    };

    function getSelectedSetting() {
        return selectedSetting;
    }

    function setSelectedSetting(settingName) {
        selectedSetting = settingName;
    }

    function getValue(settingName) {
        return selectedValues[settingName];
    }

    function setValue(settingName, value) {
        selectedValues[settingName] = value;
    }

    function restoreSavedLanguage() {
        language.restoreSavedLanguage(selectedValues);
    }

    function restoreSavedAudio() {
        const audio = window.PortfolioAudio;

        if (audio && typeof audio.isEnabled === "function") {
            selectedValues.audio = audio.isEnabled() ? "On" : "Off";
        }
    }

    function updateAudioSetting(nextValue) {
        const audio = window.PortfolioAudio;

        if (!audio || typeof audio.setEnabled !== "function") {
            return false;
        }

        return audio.setEnabled(
            language.normalizeValue(nextValue) === "ON"
        );
    }

    return {
        getSelectedSetting,
        setSelectedSetting,
        getValue,
        setValue,
        restoreSavedLanguage,
        restoreSavedAudio,
        updateAudioSetting
    };
})();