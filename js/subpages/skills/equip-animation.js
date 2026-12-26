window.PortfolioSkillsEquipAnimation = (() => {
    function play(root, index) {
        if (document.documentElement.classList.contains("reduced-motion") ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const page = PortfolioSkillsUtils.getPage();

        if (!page || !root) {
            return;
        }

        const tab = root.querySelector(
            '[data-skills-tab="' + index + '"]'
        );

        if (!tab) {
            return;
        }

        const icon = tab.querySelector(".skills-tab-icon");
        const origin = icon || tab;
        const originRect = origin.getBoundingClientRect();
        const pageRect = page.getBoundingClientRect();
        const style = getComputedStyle(tab);

        function number(name) {
            return parseFloat(style.getPropertyValue(name)) || 0;
        }

        const originX =
            originRect.left + originRect.width / 2 - pageRect.left;

        const originY =
            originRect.top + originRect.height / 2 - pageRect.top;

        const offsetX =
            number("--skills-equip-origin-x") +
            number("--skills-tab-triangle-x");

        const offsetY =
            number("--skills-equip-origin-y") +
            number("--skills-tab-triangle-y");

        page.querySelectorAll(".skills-equip-burst").forEach(element => {
            element.remove();
        });

        const burst = document.createElement("div");
        burst.className = "skills-equip-burst";
        burst.setAttribute("aria-hidden", "true");
        burst.style.setProperty(
            "--skills-burst-origin-x",
            (originX + offsetX) + "px"
        );

        burst.style.setProperty(
            "--skills-burst-origin-y",
            (originY + offsetY) + "px"
        );

        const facets = ["main", "left", "right", "inner"];

        facets.forEach(name => {
            const facet = document.createElement("span");
            facet.className =
                "skills-equip-facet skills-equip-facet-" + name;

            burst.appendChild(facet);
        });

        function removeBurst(event) {
            if (event.target === burst) {
                burst.remove();
            }
        }

        burst.addEventListener("animationend", removeBurst);
        burst.addEventListener("animationcancel", removeBurst);

        page.appendChild(burst);
    }

    return { play };
})();