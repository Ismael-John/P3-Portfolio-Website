window.ExperienceInfo = (() => {
    const CLOSE_DURATION = 350;

    let overlay = null;
    let title = null;
    let description = null;
    let okButton = null;

    let previousFocus = null;
    let closeTimer = null;

    function createPopup() {
        if (overlay) {
            return;
        }

        overlay = ExperienceInfoMarkup.create();

        title = overlay.querySelector(".experience-info-title");
        description = overlay.querySelector(".experience-info-description");
        okButton = overlay.querySelector(".experience-info-ok");

        ExperienceInfoEvents.initialize(overlay, close, updateScale);

        updateScale();
    }

    function updateScale() {
        ExperienceInfoLayout.updateScale(overlay);
    }

    function getShardInformation(shard) {
        if (!shard) {
            return null;
        }

        const group = shard.dataset.experienceGroup;
        const index = Number(shard.dataset.experienceIndex);

        return ExperienceInfoData[group]?.[index] || null;
    }

    function clearCloseTimer() {
        clearTimeout(closeTimer);
        closeTimer = null;
    }

    function open(shard) {
        if (!shard || !ExperienceInfoLayout.isExperiencePageActive()) {
            return;
        }

        const page = document.getElementById("page-experience");
        const info = getShardInformation(shard);

        if (!page.contains(shard) || !info) {
            return;
        }

        createPopup();
        clearCloseTimer();

        previousFocus = document.activeElement;

        title.textContent = info.title || "";
        description.textContent = info.description || "";
        description.scrollTop = 0;

        updateScale();

        overlay.hidden = false;
        overlay.style.display = "";

        void overlay.offsetWidth;

        overlay.classList.add("is-open");
        overlay.setAttribute("aria-hidden", "false");

        okButton.focus({ preventScroll: true });
    }

    function hidePopup() {
        overlay.hidden = true;
        overlay.style.display = "none";
        closeTimer = null;
    }

    function close(immediate = false) {
        if (!overlay) {
            return;
        }

        const wasOpen = overlay.classList.contains("is-open");

        overlay.classList.remove("is-open");

        if (wasOpen && previousFocus?.isConnected &&
            !overlay.contains(previousFocus)) {
            previousFocus.focus({ preventScroll: true });
        }

        if (overlay.contains(document.activeElement)) {
            document.activeElement.blur();
        }

        overlay.setAttribute("aria-hidden", "true");

        previousFocus = null;
        clearCloseTimer();

        if (immediate) {
            hidePopup();
        } else {
            closeTimer = setTimeout(hidePopup, CLOSE_DURATION);
        }
    }

    function checkPageState() {
        if (
            overlay?.classList.contains("is-open") &&
            !ExperienceInfoLayout.isExperiencePageActive()
        ) {
            close(true);
        }
    }

    function initialize() {
        ExperienceInfoAudio.initialize();
        ExperienceInfoEvents.watchPage(checkPageState);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, { once: true });
    } else {
        initialize();
    }

    return {
        open,
        close,
        updateScale
    };
})();