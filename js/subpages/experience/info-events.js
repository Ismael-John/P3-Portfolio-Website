window.ExperienceInfoEvents = (() => {
    function initialize(overlay, close, updateScale) {
        const okButton = overlay.querySelector(".experience-info-ok");

        okButton.addEventListener("click", () => {
            ExperienceInfoAudio.playClick();
            close();
        });

        overlay.addEventListener("click", event => {
            if (event.target === overlay) {
                close();
            }
        });

        document.addEventListener("keydown", event => {
            if (overlay.hidden) {
                return;
            }

            if (event.key === "Escape" || event.key === "Tab") {
                event.preventDefault();
                event.stopImmediatePropagation();
            }
        }, true);

        window.addEventListener("resize", () => {
            if (!overlay.hidden) {
                updateScale();
            }
        });
    }

    function watchPage(checkPageState) {
        const container = document.getElementById("page-container");

        if (!container) {
            return;
        }

        let observedPage;

        const options = {
            attributes: true,
            attributeFilter: [
                "class",
                "style",
                "hidden",
                "aria-hidden"
            ]
        };

        const observer = new MutationObserver(() => {
            observePage();
            checkPageState();
        });

        function observePage() {
            const page = document.getElementById("page-experience");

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
        initialize,
        watchPage
    };
})();