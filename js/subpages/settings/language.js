
window.PortfolioSettingsLanguage = (() => {
    const knownValues = {
        AAN: "On",
        UIT: "Off",
        DOWNLOADEN: "Download",
        BEKIJKEN: "View",
        NEDERLANDS: "Nederlands"
    };

    const languageValues = {
        ENGLISH: "en",
        NEDERLANDS: "nl",
        DUTCH: "nl"
    };

    function getLanguage() {
        return window.PortfolioLanguage?.getLanguage() ?? "en";
    }

    function translate(value) {
        return window.PortfolioLanguage?.translate(value) ?? value;
    }

    function normalizeValue(value) {
        return String(value ?? "").trim().toUpperCase();
    }

    function getOptionValue(option) {
        if (!option.dataset.originalValue) {
            const displayed = option.textContent.trim();

            option.dataset.originalValue =
                knownValues[normalizeValue(displayed)] ?? displayed;
        }

        return option.dataset.originalValue;
    }

    function getLanguageOptionValue(option) {
        const value = normalizeValue(getOptionValue(option));

        return languageValues[value] ?? null;
    }

    function restoreSavedLanguage(selectedValues) {
        selectedValues.language =
            getLanguage() === "nl" ? "Nederlands" : "English";
    }

    return {
        getLanguage,
        translate,
        normalizeValue,
        getOptionValue,
        getLanguageOptionValue,
        restoreSavedLanguage
    };
})();
