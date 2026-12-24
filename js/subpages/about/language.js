window.PortfolioAboutLanguage = (() => {
    let initialized = false;

    function getDescriptions() {
        const page = document.getElementById("page-about");

        if (!page) {
            return [];
        }

        return page.querySelectorAll(
            ".about-description[data-about-language]"
        );
    }

    function refresh() {
        let language = "en";

        if (window.PortfolioLanguage) {
            language = PortfolioLanguage.getLanguage() ?? "en";
        }

        getDescriptions().forEach(description => {
            const isActive = description.dataset.aboutLanguage === language;

            description.hidden = !isActive;
            description.setAttribute("aria-hidden", String(!isActive));
        });
    }

    function init() {
        if (!initialized) {
            initialized = true;

            document.addEventListener(
                "portfolio:languagechange",
                refresh
            );
        }

        refresh();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }

    return {
        init,
        refresh
    };
})();