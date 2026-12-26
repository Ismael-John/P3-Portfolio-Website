window.SettingsCredits = (() => {
    const CLOSE_DELAY = 350;
    const DESIGN_WIDTH = 1130;
    const DESIGN_HEIGHT = 693;
    const VIEWPORT_MARGIN = 24;
    const MIN_SCALE = 0.1;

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

        const availableWidth = Math.max(
            0, window.innerWidth - VIEWPORT_MARGIN
        );

        const availableHeight = Math.max(
            0, window.innerHeight - VIEWPORT_MARGIN
        );

        const baseScale = parseFloat(
            window.getComputedStyle(popup.overlay)
                .getPropertyValue("--settings-credits-scale")
        ) || 1;

        const scale = Math.min(
            1,
            availableWidth / (DESIGN_WIDTH * baseScale),
            availableHeight / (DESIGN_HEIGHT * baseScale)
        );

        popup.overlay.style.setProperty(
            "--settings-credits-responsive-scale",
            Math.max(MIN_SCALE, scale)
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

        if (previousFocus?.isConnected &&
            !popup.overlay.contains(previousFocus)) {
            previousFocus.focus({ preventScroll: true });
        }

        if (popup.overlay.contains(document.activeElement)) {
            document.activeElement.blur();
        }

        popup.overlay.setAttribute("aria-hidden", "true");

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