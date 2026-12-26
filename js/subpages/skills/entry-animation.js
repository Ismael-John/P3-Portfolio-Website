window.PortfolioSkillsEntryAnimation = (() => {
    function animateElements(root, selector) {
        if (!root) {
            return;
        }

        const elements = root.querySelectorAll(selector);
        const reducedMotion =
            document.documentElement.classList.contains("reduced-motion");

        elements.forEach((element, index) => {
            if (!reducedMotion) {
                element.classList.remove("skills-animate-in");
            }

            element.style.setProperty(
                "--skills-animation-index",
                index
            );
        });

        if (!reducedMotion) {
            void root.offsetWidth;
        }

        elements.forEach(element => {
            element.classList.add("skills-animate-in");
        });
    }

    function playEntry(root) {
        animateElements(root, ".skills-tab");
        animateElements(root, ".skills-item");
    }

    function playCategory(root) {
        animateElements(root, ".skills-item");
    }

    return {
        playEntry,
        playCategory
    };
})();