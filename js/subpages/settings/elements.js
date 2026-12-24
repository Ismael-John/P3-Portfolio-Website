window.PortfolioSettingsElements = (() => {
    const config = window.PortfolioSettingsConfig;

    function getPage() {
        return document.getElementById(config.pageId);
    }

    function getRows() {
        const page = getPage();

        if (!page) {
            return [];
        }

        return Array.from(page.querySelectorAll(config.rowSelector))
            .filter(row => getComputedStyle(row).display !== "none");
    }

    function getRow(settingName) {
        return getRows().find(
            row => row.dataset.setting === settingName
        ) ?? null;
    }

    function getOptions(row) {
        return row
            ? Array.from(row.querySelectorAll(config.optionSelector))
            : [];
    }

    function getInfoElement() {
        return getPage()?.querySelector("#settings-info-text") ?? null;
    }

    function isSettingsVisible() {
        const page = getPage();

        return !!page && (
            page.classList.contains("active") ||
            page.classList.contains("opened")
        );
    }

    return {
        getPage,
        getRows,
        getRow,
        getOptions,
        getInfoElement,
        isSettingsVisible
    };
})();