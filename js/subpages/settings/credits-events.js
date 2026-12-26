window.PortfolioCreditsEvents = (() => {
    const clickAudio = PortfolioAudio.createSound("popupClick");

    const getPage = () => document.getElementById("page-settings");

    function getLanguage() {
        const language = window.PortfolioLanguage?.getLanguage?.();

        if (language === "en" || language === "nl") return language;

        return document.documentElement.lang?.toLowerCase()
            .split("-")[0] === "nl" ? "nl" : "en";
    }

    function isSettingsVisible() {
        const page = getPage();

        return Boolean(
            page &&
            page.getClientRects().length &&
            getComputedStyle(page).visibility !== "hidden"
        );
    }

    function bindPopup(popup, close) {
        popup.okButton.addEventListener("click", () => {
            PortfolioAudio.playSound(clickAudio);
            close();
        });

        popup.overlay.addEventListener("click", event => {
            if (event.target === popup.overlay) close();
        });
    }

    function handleClick(event, actions) {
        if (!(event.target instanceof Element)) return;
        if (!getPage()?.contains(event.target)) return;

        if (event.target.closest(
            '.settings-row[data-setting="credits"] .settings-option'
        )) actions.open();
    }

    function handleKeyDown(event, actions) {
        const popup = actions.getPopup();

        if (popup && !popup.overlay.hidden &&
            (event.key === "Escape" || event.key === "Tab")) {
            event.preventDefault();
            event.stopImmediatePropagation();
            return;
        }

        if (actions.isOpen()) {
            return;
        }

        if (!isSettingsVisible()) return;
        if (event.key !== "Enter" && event.key !== " ") return;

        if (event.target instanceof Element &&
            event.target.closest(".back-button")) return;

        if (getPage().querySelector(
            '.settings-row[data-setting="credits"].selected'
        )) {
            event.preventDefault();
            actions.open();
        }
    }

    function initialize(actions) {
        document.addEventListener("click", event => handleClick(event, actions));
        document.addEventListener("keydown", event => handleKeyDown(event, actions), true);

        window.addEventListener("resize", () => {
            const popup = actions.getPopup();

            if (popup && !popup.overlay.hidden) {
                actions.updateScale();
            }
        });

        const container = document.getElementById("page-container");

        if (!container) return;

        let observedPage;

        const options = {
            attributes: true,
            attributeFilter: ["class", "style", "hidden", "aria-hidden"]
        };

        const observer = new MutationObserver(() => {
            observePage();

            if (actions.isOpen() && !isSettingsVisible()) actions.close(true);
        });

        function observePage() {
            const page = getPage();

            if (page === observedPage) {
                return;
            }

            observer.disconnect();

            observer.observe(container, {
                ...options,
                childList: true
            });

            if (page) {
                observer.observe(page, options);
            }

            observedPage = page;
        }

        observePage();
    }

    return {
        getLanguage,
        isSettingsVisible,
        bindPopup,
        initialize
    };
})();