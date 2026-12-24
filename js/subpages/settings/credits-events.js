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
        if (actions.isOpen()) {
            const popup = actions.getPopup();

            if (event.key === "Escape") {
                event.preventDefault();
                event.stopImmediatePropagation();
                actions.close();
            } else if (event.key === "Tab") {
                event.preventDefault();
                event.stopImmediatePropagation();

                const target = document.activeElement === popup.okButton
                    ? popup.descriptionElement
                    : popup.okButton;

                target.focus({ preventScroll: true });
            } else {
                event.stopPropagation();

                if (
                    document.activeElement === popup.okButton &&
                    (event.key === "Enter" || event.key === " ")
                ) {
                    event.preventDefault();
                    popup.okButton.click();
                }
            }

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
        window.addEventListener("resize", actions.updateScale);

        const container = document.getElementById("page-container");

        if (!container) return;

        const observer = new MutationObserver(() => {
            if (actions.isOpen() && !isSettingsVisible()) actions.close(true);
        });

        observer.observe(container, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["class", "style", "hidden", "aria-hidden"]
        });
    }

    return {
        getLanguage,
        isSettingsVisible,
        bindPopup,
        initialize
    };
})();