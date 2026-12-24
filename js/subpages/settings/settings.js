window.PortfolioSettings = (() => {
    "use strict";

    const elements = window.PortfolioSettingsElements;
    const language = window.PortfolioSettingsLanguage;
    const state = window.PortfolioSettingsState;
    const selection = window.PortfolioSettingsSelection;
    const options = window.PortfolioSettingsOptions;
    const mouse = window.PortfolioSettingsMouse;

    let initialized = false;

    function handleLanguageChange() {
        state.restoreSavedLanguage();

        selection.updateOptionHighlights();
        selection.selectSetting(state.getSelectedSetting());
    }

    function init() {
        if (!elements.getPage()) return;

        elements.getRows().forEach(row => {
            elements.getOptions(row).forEach(language.getOptionValue);
        });

        state.restoreSavedLanguage();
        state.restoreSavedAudio();

        selection.updateOptionHighlights();
        selection.selectSetting(state.getSelectedSetting());
    }

    function registerEvents() {
        if (initialized) return;

        initialized = true;

        document.addEventListener("mouseover", mouse.handleMouseOver);
        document.addEventListener("click", mouse.handleClick);

        document.addEventListener(
            "portfolio:languagechange",
            handleLanguageChange
        );
    }

    registerEvents();
    init();

    return {
        init,
        selectSetting: selection.selectSetting,
        selectOption: options.selectOption
    };
})();