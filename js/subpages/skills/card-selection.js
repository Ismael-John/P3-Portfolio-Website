window.PortfolioSkillsCardSelection = (() => {
    function normalize(skills, selectedSkill) {
        if (!skills.length) {
            return -1;
        }

        if (
            !Number.isInteger(selectedSkill) ||
            selectedSkill < 0 ||
            selectedSkill >= skills.length
        ) {
            return 0;
        }

        return selectedSkill;
    }

    function apply(root, selectedSkill) {
        if (!root) {
            return;
        }

        const cards = root.querySelectorAll(".skills-item");

        cards.forEach(card => {
            const index = Number(card.dataset.skillsCard);
            const selected = index === selectedSkill;

            card.classList.toggle(
                "skills-card-selected",
                selected
            );

            const button = card.querySelector(".skills-item-button");

            if (button) {
                button.setAttribute("aria-current", selected);
            }
        });
    }

    return {
        normalize,
        apply
    };
})();