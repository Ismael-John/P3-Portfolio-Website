window.PortfolioSettingsSelection = (() => {
    const config = window.PortfolioSettingsConfig;
    const elements = window.PortfolioSettingsElements;
    const language = window.PortfolioSettingsLanguage;
    const state = window.PortfolioSettingsState;

    function selectSetting(settingName) {
        const selectedRow = elements.getRow(settingName);

        if (!selectedRow) return;

        state.setSelectedSetting(settingName);

        elements.getRows().forEach(row => {
            const selected = row === selectedRow;

            row.classList.toggle("selected", selected);
            row.dataset.selected = String(selected);
        });

        const info = elements.getInfoElement();

        if (info) {
            info.textContent = language.translate(
                selectedRow.dataset.info || ""
            );
        }
    }

    function setOptionActive(option, active) {
        option.classList.toggle("active", active);
        option.dataset.optionActive = String(active);
        option.setAttribute("aria-pressed", String(active));
    }

    function updateOptionHighlights() {
        elements.getRows().forEach(row => {
            const settingName = row.dataset.setting;
            const options = elements.getOptions(row);

            if (config.actionSettings.has(settingName)) {
                options.forEach(option => {
                    setOptionActive(option, false);
                });

                return;
            }

            const selectedValue = language.normalizeValue(
                state.getValue(settingName) ??
                config.defaultValues[settingName]
            );

            options.forEach(option => {
                const originalValue = language.normalizeValue(
                    language.getOptionValue(option)
                );

                setOptionActive(
                    option,
                    originalValue === selectedValue
                );
            });
        });
    }

    return {
        selectSetting,
        updateOptionHighlights
    };
})();