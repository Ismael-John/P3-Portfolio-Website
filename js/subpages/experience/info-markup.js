window.ExperienceInfoMarkup = (() => {
    function create() {
        const overlay = document.createElement("div");

        overlay.className = "experience-info-overlay";
        overlay.setAttribute("aria-hidden", "true");
        overlay.hidden = true;
        overlay.style.display = "none";

        overlay.innerHTML = [
            '<div class="experience-info-panel" role="dialog" aria-modal="true" aria-labelledby="experience-info-heading" aria-describedby="experience-info-description">',

                '<div class="experience-info-shadow" aria-hidden="true"></div>',

                '<img class="experience-info-exclamation" src="assets/images/info_texture_ex.png" alt="" draggable="false" aria-hidden="true">',

                '<div class="experience-info-title-bar">',
                    '<span id="experience-info-heading" class="experience-info-title"></span>',
                '</div>',

                '<div id="experience-info-description" class="experience-info-description"></div>',

                '<button class="experience-info-ok" type="button" aria-label="Close information">',
                    '<img class="experience-info-ok-base" src="assets/images/ok_clear.png" alt="" draggable="false">',
                '</button>',

            '</div>'
        ].join("");

        document.body.appendChild(overlay);

        return overlay;
    }

    return { create };
})();