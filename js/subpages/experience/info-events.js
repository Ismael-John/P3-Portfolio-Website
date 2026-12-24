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
            if (!overlay.classList.contains("is-open")) {
                return;
            }

            if (event.key === "Escape") {
                event.preventDefault();
                close();
            } else if (event.key === "Tab") {
                event.preventDefault();
                okButton.focus({ preventScroll: true });
            }
        });

        window.addEventListener("resize", updateScale);
    }

    function watchPage(checkPageState) {
        const container = document.getElementById("page-container");

        if (!container) {
            return;
        }

        const observer = new MutationObserver(checkPageState);

        observer.observe(container, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: [
                "class",
                "style",
                "hidden",
                "aria-hidden"
            ]
        });
    }

    return {
        initialize,
        watchPage
    };
})();