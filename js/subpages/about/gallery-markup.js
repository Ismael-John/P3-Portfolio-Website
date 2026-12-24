window.PortfolioAboutGalleryMarkup = (() => {
    function createWhiteBacking() {
        return [
            '<div class="asg-white-backing" aria-hidden="true">',
                '<svg viewBox="0 0 100 100" preserveAspectRatio="none">',
                    '<path d="M 2.5,4.87 L 93.5,0.13 Q 96,0 96.11,2.5 L 99.89,92.5 Q 100,95 97.5,95.13 L 7.5,99.87 Q 5,100 4.87,97.5 L 0.13,7.5 Q 0,5 2.5,4.87 Z" fill="currentColor"></path>',
                '</svg>',
            '</div>'
        ].join("");
    }

    function createAccent(position, location) {
        const points = position === "top"
            ? "0,4 29,0 4,65"
            : "90,65 100,96 49,100";

        return [
            '<div class="asg-' + location + '-accent asg-' + location + '-' + position + '" aria-hidden="true">',
                '<svg class="asg-accent-svg asg-' + position + '-svg" viewBox="0 0 100 100" preserveAspectRatio="none">',
                    '<polygon points="' + points + '" fill="currentColor"></polygon>',
                '</svg>',
            '</div>'
        ].join("");
    }

    function createArrow(direction) {
        const label = direction === "previous"
            ? "Previous photo"
            : "Next photo";

        return [
            '<button class="asg-arrow asg-' + direction + '" type="button" aria-label="' + label + '">',
                '<span class="asg-arrow-direction" aria-hidden="true">',
                    '<svg class="asg-arrow-svg" viewBox="0 0 70 70">',
                        '<polyline class="asg-arrow-black" points="56,9 22,35 56,61"></polyline>',
                        '<polyline class="asg-arrow-white" points="56,9 22,35 56,61"></polyline>',
                        '<polygon class="asg-arrow-red" points="8,35 47,7 47,63"></polygon>',
                    '</svg>',
                '</span>',
            '</button>'
        ].join("");
    }

    function create() {
        const gallery = document.createElement("div");

        gallery.className = "about-svg-gallery";
        gallery.setAttribute("role", "group");
        gallery.setAttribute("aria-label", "Personal photo gallery");

        gallery.innerHTML = [
            '<div class="asg-body">',
                createWhiteBacking(),
                createAccent("top", "outside"),
                createAccent("bottom", "outside"),

                '<div class="asg-photo-frame">',
                    '<img class="asg-photo asg-current" alt="" draggable="false">',
                    '<img class="asg-photo asg-incoming" alt="" aria-hidden="true" draggable="false">',
                    createAccent("top", "inside"),
                    createAccent("bottom", "inside"),
                '</div>',
            '</div>',

            '<div class="asg-controls">',
                createArrow("previous"),
                createArrow("next"),
            '</div>'
        ].join("");

        return gallery;
    }

    return { create };
})();