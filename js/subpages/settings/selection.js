window.PortfolioSettingsSelection = (() => {
    const config = window.PortfolioSettingsConfig;
    const elements = window.PortfolioSettingsElements;
    const language = window.PortfolioSettingsLanguage;
    const state = window.PortfolioSettingsState;

    function selectSetting(settingName) {
        const rows = elements.getRows();
        const selectedRow = rows.find(row =>
            row.dataset.setting === settingName
        );

        if (!selectedRow) return;

        state.setSelectedSetting(settingName);

        rows.forEach(row => {
            const selected = row === selectedRow;
            const value = String(selected);

            row.classList.toggle("selected", selected);

            if (row.dataset.selected !== value) {
                row.dataset.selected = value;
            }
        });

        const info = elements.getInfoElement();

        if (info) {
            const text = language.translate(
                selectedRow.dataset.info || ""
            );

            if (info.textContent !== text) {
                info.textContent = text;
            }
        }
    }

    function setOptionActive(option, active) {
        const value = String(active);

        option.classList.toggle("active", active);

        if (option.dataset.optionActive !== value) {
            option.dataset.optionActive = value;
        }

        if (option.getAttribute("aria-pressed") !== value) {
            option.setAttribute("aria-pressed", value);
        }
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