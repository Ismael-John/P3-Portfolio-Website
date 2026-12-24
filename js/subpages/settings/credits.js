window.SettingsCredits = (() => {
    const CLOSE_DELAY = 350;

    let popup = null;
    let previousFocus = null;
    let closeTimer = null;

    function updateLanguage() {
        const language = PortfolioCreditsEvents.getLanguage();
        const translation = PortfolioCreditsData[language];

        popup.titleElement.textContent = translation.title;
        popup.descriptionElement.textContent = translation.description;

        popup.okButton.setAttribute(
            "aria-label",
            language === "nl" ? "Credits sluiten" : "Close credits"
        );
    }

    function updateScale() {
        if (!popup) {
            return;
        }

        const width = Math.max(0, window.innerWidth - 48);
        const height = Math.max(0, window.innerHeight - 48);
        const scale = Math.min(1, width / 1100, height / 353);

        popup.overlay.style.setProperty(
            "--settings-credits-responsive-scale",
            Math.max(0.1, scale)
        );
    }

    function isOpen() {
        return Boolean(popup?.overlay.classList.contains("is-open"));
    }

    function createPopup() {
        if (popup) {
            return;
        }

        popup = PortfolioCreditsMarkup.create();

        PortfolioCreditsEvents.bindPopup(popup, close);
    }

    function clearCloseTimer() {
        clearTimeout(closeTimer);
        closeTimer = null;
    }

    function open() {
        if (!PortfolioCreditsEvents.isSettingsVisible() || isOpen()) {
            return;
        }

        createPopup();
        clearCloseTimer();

        previousFocus = document.activeElement;

        updateLanguage();
        updateScale();

        popup.overlay.hidden = false;

        void popup.overlay.offsetWidth;

        popup.overlay.classList.add("is-open");
        popup.overlay.setAttribute("aria-hidden", "false");
        popup.okButton.focus({ preventScroll: true });
    }

    function close(immediate = false) {
        if (!popup) {
            return;
        }

        popup.overlay.classList.remove("is-open");
        popup.overlay.setAttribute("aria-hidden", "true");

        if (previousFocus?.isConnected) {
            previousFocus.focus({ preventScroll: true });
        }

        previousFocus = null;

        clearCloseTimer();

        if (immediate) {
            popup.overlay.hidden = true;
            return;
        }

        closeTimer = setTimeout(() => {
            popup.overlay.hidden = true;
            closeTimer = null;
        }, CLOSE_DELAY);
    }

    function getPopup() {
        return popup;
    }

    PortfolioCreditsEvents.initialize({
        open,
        close,
        isOpen,
        updateScale,
        getPopup
    });

    return {
        open,
        close,
        updateScale
    };
})();