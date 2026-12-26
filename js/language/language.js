window.PortfolioLanguage = (() => {
    const STORAGE_KEY = "portfolio-language";
    const DEFAULT_LANGUAGE = "en";

    const translator = window.PortfolioLanguageTranslator;
    const dom = window.PortfolioLanguageDOM;
    const observer = window.PortfolioLanguageObserver;

    function readStoredLanguage() {
        try {
            return translator.normalizeLanguage(
                localStorage.getItem(STORAGE_KEY)
            );
        } catch {
            return DEFAULT_LANGUAGE;
        }
    }

    let currentLanguage = readStoredLanguage();
    let initialized = false;

    function getLanguage() {
        return currentLanguage;
    }

    function translate(value, language = currentLanguage) {
        return translator.translate(value, language);
    }

    function refresh(roots) {
        dom.refresh(currentLanguage, roots);
    }

    function saveLanguage() {
        try {
            localStorage.setItem(STORAGE_KEY, currentLanguage);
        } catch {
            // Language remains available for the current session.
        }
    }

    function setLanguage(language) {
        currentLanguage = translator.normalizeLanguage(language);

        saveLanguage();
        refresh();

        document.dispatchEvent(
            new CustomEvent("portfolio:languagechange", {
                detail: {
                    language: currentLanguage
                }
            })
        );

        return currentLanguage;
    }

    function init() {
        if (!initialized) {
            initialized = true;
            observer.start(refresh);
        }

        refresh();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, {
            once: true
        });
    } else {
        init();
    }

    return {
        init,
        refresh,
        translate,
        getLanguage,
        setLanguage
    };
})();